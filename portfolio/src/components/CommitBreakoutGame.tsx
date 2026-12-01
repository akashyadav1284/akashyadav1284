"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

interface LanguageMetric {
  name: string;
  count: number;
  percentage: number;
}

interface CommitBreakoutGameProps {
  languages: LanguageMetric[];
  recentCommits: number;
  activeDays: number;
}

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#F7DF1E",
  Python: "#3776AB",
  HTML: "#E34F26",
  CSS: "#264DE4",
  "C++": "#00599C",
  C: "#A8B9CC",
};

interface Brick {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  label: string;
  pct: number;
  hits: number;
}

export default function CommitBreakoutGame({
  languages,
  recentCommits,
  activeDays,
}: CommitBreakoutGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [activeColor, setActiveColor] = useState("#B99A63");
  const [activeLang, setActiveLang] = useState("MIXED");
  const [resetTick, setResetTick] = useState(0);

  // Commit count & active days directly scale orb radius and paddle width!
  const orbRadius = Math.min(14, Math.max(7, 7 + Math.round(recentCommits * 0.03)));
  const paddleWidth = Math.min(180, Math.max(104, 100 + activeDays));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 960;
    const H = 310;
    canvas.width = W;
    canvas.height = H;

    const langs =
      languages.length > 0
        ? languages
        : [
            { name: "TypeScript", count: 11, percentage: 65 },
            { name: "HTML", count: 3, percentage: 18 },
            { name: "JavaScript", count: 2, percentage: 12 },
            { name: "Python", count: 1, percentage: 5 },
          ];

    const totalPct = langs.reduce((s, l) => s + l.percentage, 0) || 100;
    const gap = 10;
    const margin = 24;
    const availW = W - margin * 2 - gap * (langs.length - 1);

    const bricks: Brick[] = [];
    let bx = margin;
    langs.forEach((lg, idx) => {
      const bw =
        idx === langs.length - 1
          ? W - margin - bx
          : Math.max(76, (lg.percentage / totalPct) * availW);
      const bh = 28 + Math.round((lg.percentage / 100) * 22);
      bricks.push({
        x: bx,
        y: 28,
        w: bw,
        h: bh,
        color: LANG_COLORS[lg.name] || "#B99A63",
        label: lg.name,
        pct: lg.percentage,
        hits: 0,
      });
      bx += bw + gap;
    });

    let paddleX = (W - paddleWidth) / 2;
    let ballX = W * 0.35;
    let ballY = H - 60;
    let vx = 3.6;
    let vy = -3.4;
    let currentColor = bricks[0]?.color || "#3178C6";
    const trail: Array<{ x: number; y: number; color: string }> = [];

    let animId = 0;

    const onPointerMove = (clientX: number) => {
      const rect = canvas.getBoundingClientRect();
      const relX = ((clientX - rect.left) / rect.width) * W;
      paddleX = Math.max(margin, Math.min(W - margin - paddleWidth, relX - paddleWidth / 2));
    };

    const handleMouse = (e: MouseEvent) => onPointerMove(e.clientX);
    const handleTouch = (e: TouchEvent) => {
      if (e.touches[0]) onPointerMove(e.touches[0].clientX);
    };

    canvas.addEventListener("mousemove", handleMouse);
    canvas.addEventListener("touchmove", handleTouch, { passive: true });

    const tick = () => {
      ctx.fillStyle = "#050506";
      ctx.fillRect(0, 0, W, H);

      // Subtle architectural grid
      ctx.strokeStyle = "rgba(185,185,185,0.03)";
      ctx.lineWidth = 1;
      for (let gx = 0; gx < W; gx += 48) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, H);
        ctx.stroke();
      }

      // Draw & collide bricks
      for (const b of bricks) {
        ctx.fillStyle = `${b.color}28`;
        ctx.strokeStyle = b.color;
        ctx.lineWidth = b.hits > 0 ? 2.2 : 1.4;
        ctx.fillRect(b.x, b.y, b.w, b.h);
        ctx.strokeRect(b.x, b.y, b.w, b.h);

        ctx.fillStyle = "#EEEEEE";
        ctx.font = "600 10px monospace";
        ctx.textAlign = "center";
        ctx.fillText(`${b.label.toUpperCase()} · ${b.pct}%`, b.x + b.w / 2, b.y + b.h / 2 + 3);

        // Collision check
        if (
          ballX + orbRadius > b.x &&
          ballX - orbRadius < b.x + b.w &&
          ballY + orbRadius > b.y &&
          ballY - orbRadius < b.y + b.h
        ) {
          vy = Math.abs(vy);
          b.hits += 1;
          currentColor = b.color;
          setActiveColor(b.color);
          setActiveLang(b.label);
          setScore((s) => s + 10);
        }
      }

      // Update ball physics
      ballX += vx;
      ballY += vy;

      if (ballX - orbRadius < margin || ballX + orbRadius > W - margin) {
        vx = -vx;
        ballX = Math.max(margin + orbRadius, Math.min(W - margin - orbRadius, ballX));
      }
      if (ballY - orbRadius < 10) {
        vy = Math.abs(vy);
      }

      // Paddle collision
      const paddleY = H - 28;
      if (
        ballY + orbRadius >= paddleY &&
        ballY - orbRadius <= paddleY + 10 &&
        ballX >= paddleX &&
        ballX <= paddleX + paddleWidth
      ) {
        const hitOffset = (ballX - (paddleX + paddleWidth / 2)) / (paddleWidth / 2);
        vx = hitOffset * 5.2;
        vy = -Math.abs(vy);
        ballY = paddleY - orbRadius - 1;
      }

      // Respawn softly if below paddle
      if (ballY > H + 20) {
        ballX = paddleX + paddleWidth / 2;
        ballY = paddleY - 24;
        vy = -3.4;
      }

      // Record & draw commit trajectory trace
      trail.push({ x: ballX, y: ballY, color: currentColor });
      if (trail.length > 36) trail.shift();

      for (let i = 1; i < trail.length; i++) {
        const alpha = i / trail.length;
        ctx.strokeStyle = trail[i].color;
        ctx.globalAlpha = alpha * 0.65;
        ctx.lineWidth = Math.max(1.5, orbRadius * 0.45 * alpha);
        ctx.beginPath();
        ctx.moveTo(trail[i - 1].x, trail[i - 1].y);
        ctx.lineTo(trail[i].x, trail[i].y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Draw Energy Orb
      ctx.fillStyle = currentColor;
      ctx.beginPath();
      ctx.arc(ballX, ballY, orbRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#EEEEEE";
      ctx.beginPath();
      ctx.arc(ballX, ballY, orbRadius * 0.42, 0, Math.PI * 2);
      ctx.fill();

      // Draw Paddle
      ctx.fillStyle = "#141416";
      ctx.strokeStyle = currentColor;
      ctx.lineWidth = 2;
      ctx.fillRect(paddleX, paddleY, paddleWidth, 9);
      ctx.strokeRect(paddleX, paddleY, paddleWidth, 9);

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener("mousemove", handleMouse);
      canvas.removeEventListener("touchmove", handleTouch);
    };
  }, [languages, orbRadius, paddleWidth, resetTick]);

  return (
    <div className="border-t border-[#191919] pt-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] tracking-[0.24em] text-[#B99A63]">
            PLAYABLE COMMIT BREAKOUT // LANGUAGE REACTOR
          </span>
          <p className="mt-1 font-mono text-[10px] text-[#77797D]">
            MOVE CURSOR TO STEER PADDLE · SIZE SCALED BY COMMITS (ORB {orbRadius}PX / PADDLE {paddleWidth}PX)
          </p>
        </div>

        <div className="flex items-center gap-4 font-mono text-[11px]">
          <span style={{ color: activeColor }}>
            ACTIVE: {activeLang.toUpperCase()} ({activeColor})
          </span>
          <span className="text-[#EEEEEE]">HITS: {score}</span>
          <button
            type="button"
            onClick={() => {
              setScore(0);
              setResetTick((t) => t + 1);
            }}
            className="chamfer-sm inline-flex items-center gap-1.5 border border-[#2B2B2B] bg-[#101010] px-3 py-1 text-[10px] text-[#B9B9B9] hover:border-[#B99A63] hover:text-[#EEEEEE]"
          >
            <RotateCcw className="h-3 w-3" />
            <span>RESET</span>
          </button>
        </div>
      </div>

      <div className="chamfer-sm overflow-hidden border border-[#1E1E1E] bg-[#050506]">
        <canvas
          ref={canvasRef}
          className="block h-[260px] w-full cursor-crosshair sm:h-[310px]"
        />
      </div>
    </div>
  );
}
