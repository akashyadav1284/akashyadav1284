import { NextResponse } from "next/server";

export const revalidate = 3600;

interface HeatmapDay {
  date: string;
  count: number;
  level: number;
}

interface LanguageMetric {
  name: string;
  count: number;
  percentage: number;
}

function computeStreaks(days: HeatmapDay[]) {
  let longest = 0;
  let running = 0;
  let activeDays = 0;
  for (const d of days) {
    if (d.count > 0) {
      activeDays += 1;
      running += 1;
      if (running > longest) longest = running;
    } else {
      running = 0;
    }
  }
  let current = 0;
  let idx = days.length - 1;
  if (idx >= 0 && days[idx].count === 0) idx -= 1;
  while (idx >= 0 && days[idx].count > 0) {
    current += 1;
    idx -= 1;
  }
  return { currentStreak: current, longestStreak: longest, activeDays };
}

async function fetchGraphQLTelemetry(token: string) {
  const query = `
    query($login: String!) {
      user(login: $login) {
        followers { totalCount }
        repositories(first: 100, ownerAffiliations: OWNER, isFork: false) {
          totalCount
          nodes {
            name
            url
            stargazerCount
            pushedAt
            primaryLanguage { name }
          }
        }
        contributionsCollection {
          totalCommitContributions
          totalPullRequestContributions
          totalIssueContributions
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "akash-black-matter-portfolio",
    },
    body: JSON.stringify({ query, variables: { login: "akashyadav1284" } }),
    next: { revalidate: 3600 },
  });

  if (!res.ok) return null;
  const json = await res.json();
  const user = json?.data?.user;
  if (!user) return null;

  const cal = user.contributionsCollection.contributionCalendar;
  const levelMap: Record<string, number> = {
    NONE: 0,
    FIRST_QUARTILE: 1,
    SECOND_QUARTILE: 2,
    THIRD_QUARTILE: 3,
    FOURTH_QUARTILE: 4,
  };

  const heatmap: HeatmapDay[] = [];
  for (const week of cal.weeks) {
    for (const day of week.contributionDays) {
      heatmap.push({
        date: day.date,
        count: day.contributionCount,
        level: levelMap[day.contributionLevel] ?? 0,
      });
    }
  }

  const repos = user.repositories.nodes as Array<{
    name: string;
    url: string;
    stargazerCount: number;
    pushedAt: string;
    primaryLanguage: { name: string } | null;
  }>;

  const totalStars = repos.reduce((sum, r) => sum + (r.stargazerCount || 0), 0);
  const langCounts: Record<string, number> = {};
  for (const r of repos) {
    if (r.primaryLanguage?.name) {
      langCounts[r.primaryLanguage.name] = (langCounts[r.primaryLanguage.name] || 0) + 1;
    }
  }
  const totalLang = Object.values(langCounts).reduce((a, b) => a + b, 0) || 1;
  const languages: LanguageMetric[] = Object.entries(langCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({
      name,
      count,
      percentage: Math.round((count / totalLang) * 100),
    }));

  const streaks = computeStreaks(heatmap);

  return {
    available: true,
    source: "graphql" as const,
    username: "akashyadav1284",
    totalContributions: cal.totalContributions as number,
    totalCommits: user.contributionsCollection.totalCommitContributions as number,
    pullRequests: user.contributionsCollection.totalPullRequestContributions as number,
    issues: user.contributionsCollection.totalIssueContributions as number,
    publicRepos: user.repositories.totalCount as number,
    totalStars,
    followers: user.followers.totalCount as number,
    ...streaks,
    languages,
    heatmap: heatmap.slice(-364),
    recentRepos: [...repos]
      .sort((a, b) => b.pushedAt.localeCompare(a.pushedAt))
      .slice(0, 4)
      .map((r) => ({
        name: r.name,
        language: r.primaryLanguage?.name || "Multi-Language",
        stars: r.stargazerCount,
        pushedAt: r.pushedAt,
        url: r.url,
      })),
    fetchedAt: new Date().toISOString(),
  };
}

async function fetchPublicHtmlTelemetry() {
  const headers = { "User-Agent": "akash-black-matter-portfolio" };
  const [contribRes, repoRes, profileRes] = await Promise.all([
    fetch("https://github.com/users/akashyadav1284/contributions", {
      headers,
      next: { revalidate: 3600 },
    }),
    fetch("https://github.com/akashyadav1284?tab=repositories", {
      headers,
      next: { revalidate: 3600 },
    }),
    fetch("https://github.com/akashyadav1284", {
      headers,
      next: { revalidate: 3600 },
    }),
  ]);

  if (!contribRes.ok || !repoRes.ok || !profileRes.ok) {
    return null;
  }

  const [contribHtml, repoHtml, profileHtml] = await Promise.all([
    contribRes.text(),
    repoRes.text(),
    profileRes.text(),
  ]);

  const totalMatch = contribHtml.match(/(\d[\d,]*)\s+contributions\s+in the last year/);
  const totalContributions = totalMatch ? parseInt(totalMatch[1].replace(/,/g, ""), 10) : 0;

  // Map tooltip counts by cell id
  const tipCounts: Record<string, number> = {};
  const tipRegex = /<tool-tip[^>]*for="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g;
  let tm: RegExpExecArray | null;
  while ((tm = tipRegex.exec(contribHtml)) !== null) {
    const countMatch = tm[2].match(/(\d+)\s+contribution/);
    tipCounts[tm[1]] = countMatch ? parseInt(countMatch[1], 10) : 0;
  }

  const heatmap: HeatmapDay[] = [];
  const cellRegex = /<td[^>]*data-date="([^"]+)"[^>]*id="([^"]+)"[^>]*data-level="(\d+)"/g;
  let cm: RegExpExecArray | null;
  while ((cm = cellRegex.exec(contribHtml)) !== null) {
    heatmap.push({
      date: cm[1],
      count: tipCounts[cm[2]] ?? 0,
      level: parseInt(cm[3], 10),
    });
  }
  heatmap.sort((a, b) => a.date.localeCompare(b.date));

  const repoMatch = profileHtml.match(/Repositories\s*<span[^>]*>(\d+)</);
  const publicRepos = repoMatch ? parseInt(repoMatch[1], 10) : 0;

  const langCounts: Record<string, number> = {};
  const langRegex = /itemprop="programmingLanguage">([^<]+)</g;
  let lm: RegExpExecArray | null;
  while ((lm = langRegex.exec(repoHtml)) !== null) {
    const lang = lm[1].trim();
    langCounts[lang] = (langCounts[lang] || 0) + 1;
  }

  const totalLang = Object.values(langCounts).reduce((a, b) => a + b, 0) || 1;
  const languages: LanguageMetric[] = Object.entries(langCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({
      name,
      count,
      percentage: Math.round((count / totalLang) * 100),
    }));

  // Parse recent repository names from repositories tab
  const recentRepos: Array<{
    name: string;
    language: string;
    stars: number;
    pushedAt: string;
    url: string;
  }> = [];
  const repoBlockRegex =
    /href="\/akashyadav1284\/([^"/]+)"[^>]*itemprop="name codeRepository"[\s\S]{0,1200}?<\/li>/g;
  let rm: RegExpExecArray | null;
  while ((rm = repoBlockRegex.exec(repoHtml)) !== null && recentRepos.length < 4) {
    const block = rm[0];
    const name = rm[1];
    const lMatch = block.match(/itemprop="programmingLanguage">([^<]+)</);
    const tMatch = block.match(/datetime="([^"]+)"/);
    recentRepos.push({
      name,
      language: lMatch ? lMatch[1].trim() : "Multi-Language",
      stars: 0,
      pushedAt: tMatch ? tMatch[1] : new Date().toISOString(),
      url: `https://github.com/akashyadav1284/${name}`,
    });
  }

  // Also check REST API only if not rate-limited for exact stars/PRs/issues
  let totalStars: number | null = null;
  let pullRequests: number | null = null;
  let issues: number | null = null;
  let followers: number | null = null;

  try {
    const restUser = await fetch("https://api.github.com/users/akashyadav1284", {
      headers,
      next: { revalidate: 3600 },
    });
    if (restUser.ok) {
      const u = await restUser.json();
      followers = u.followers ?? null;
      const restRepos = await fetch(
        "https://api.github.com/users/akashyadav1284/repos?per_page=100",
        { headers, next: { revalidate: 3600 } }
      );
      if (restRepos.ok) {
        const list = (await restRepos.json()) as Array<{ fork: boolean; stargazers_count: number }>;
        totalStars = list
          .filter((r) => !r.fork)
          .reduce((acc, r) => acc + (r.stargazers_count || 0), 0);
      }
      const [prRes, issRes] = await Promise.all([
        fetch("https://api.github.com/search/issues?q=author:akashyadav1284+type:pr", {
          headers,
          next: { revalidate: 3600 },
        }),
        fetch("https://api.github.com/search/issues?q=author:akashyadav1284+type:issue", {
          headers,
          next: { revalidate: 3600 },
        }),
      ]);
      if (prRes.ok) pullRequests = (await prRes.json()).total_count ?? null;
      if (issRes.ok) issues = (await issRes.json()).total_count ?? null;
    }
  } catch {
    // Graceful null metrics if REST API is rate-limited
  }

  const streaks = computeStreaks(heatmap);

  return {
    available: true,
    source: "github-public" as const,
    username: "akashyadav1284",
    totalContributions,
    totalCommits: null as number | null,
    pullRequests,
    issues,
    publicRepos,
    totalStars,
    followers,
    ...streaks,
    languages,
    heatmap: heatmap.slice(-364),
    recentRepos,
    fetchedAt: new Date().toISOString(),
  };
}

export async function GET() {
  try {
    if (process.env.GITHUB_TOKEN) {
      const gql = await fetchGraphQLTelemetry(process.env.GITHUB_TOKEN);
      if (gql) return NextResponse.json(gql);
    }

    const publicData = await fetchPublicHtmlTelemetry();
    if (publicData) return NextResponse.json(publicData);

    return NextResponse.json({
      available: false,
      reason: "GitHub telemetry temporarily unreachable.",
      username: "akashyadav1284",
    });
  } catch {
    return NextResponse.json({
      available: false,
      reason: "Unable to query GitHub telemetry.",
      username: "akashyadav1284",
    });
  }
}
