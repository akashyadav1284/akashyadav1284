import { NextResponse } from "next/server";

export const revalidate = 3600; // Cache server-side for 1 hour to respect GitHub rate limits

interface GitHubRepo {
  name: string;
  fork: boolean;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  pushed_at: string;
  html_url: string;
}

export async function GET() {
  const headers: HeadersInit = {
    "User-Agent": "akash-obsidian-portfolio",
    Accept: "application/vnd.github+json",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch("https://api.github.com/users/akashyadav1284", {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch("https://api.github.com/users/akashyadav1284/repos?per_page=100&sort=updated", {
        headers,
        next: { revalidate: 3600 },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return NextResponse.json(
        {
          available: false,
          reason: "GitHub API temporarily rate-limited. Live stats cards remain available on profile.",
          username: "akashyadav1284",
          profileUrl: "https://github.com/akashyadav1284",
        },
        { status: 200 }
      );
    }

    const user = await userRes.json();
    const repos: GitHubRepo[] = await reposRes.json();

    const ownRepos = repos.filter((r) => !r.fork);
    const totalStars = ownRepos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);
    const totalForks = ownRepos.reduce((acc, r) => acc + (r.forks_count || 0), 0);

    const langCounts: Record<string, number> = {};
    for (const repo of ownRepos) {
      if (repo.language) {
        langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
      }
    }

    const totalTyped = Object.values(langCounts).reduce((a, b) => a + b, 0) || 1;
    const languages = Object.entries(langCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({
        name,
        count,
        percentage: Math.round((count / totalTyped) * 100),
      }));

    return NextResponse.json({
      available: true,
      username: user.login,
      name: user.name || "Akash Yadav",
      location: user.location || "India",
      publicRepos: user.public_repos,
      followers: user.followers,
      following: user.following,
      totalStars,
      totalForks,
      languages,
      recentRepos: ownRepos.slice(0, 4).map((r) => ({
        name: r.name,
        language: r.language,
        stars: r.stargazers_count,
        pushedAt: r.pushed_at,
        url: r.html_url,
      })),
      fetchedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      {
        available: false,
        reason: "Unable to reach GitHub telemetry endpoint.",
        username: "akashyadav1284",
        profileUrl: "https://github.com/akashyadav1284",
      },
      { status: 200 }
    );
  }
}
