"use client";
import { useEffect, useRef } from "react";
import { useTheme } from "@/components/ThemeProvider";

const TOKENS = [
  "SELECT *",
  "ETL",
  "DAG",
  "CLICKHOUSE",
  "AIRFLOW",
  "JSON",
  "SQL",
  "REDSHIFT",
  "API",
  "KAFKA",
  "PARQUET",
  "SSOT",
];

interface Conduit {
  yRatio: number;
  amp: number;
  freq: number;
  phase: number;
  color: string;
  packetT: number;
  packetSpeed: number;
}

interface FloatingToken {
  text: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
}

interface DagEdge {
  from: number;
  to: number;
}

const DAG_NODES = [
  { rx: 0.14, ry: 0.24, label: "extract" },
  { rx: 0.36, ry: 0.18, label: "transform" },
  { rx: 0.58, ry: 0.26, label: "load" },
  { rx: 0.80, ry: 0.19, label: "bi_sync" },
  { rx: 0.24, ry: 0.72, label: "s3_parquet" },
  { rx: 0.48, ry: 0.79, label: "clickhouse" },
  { rx: 0.74, ry: 0.74, label: "dq_gate" },
];

const DAG_EDGES: DagEdge[] = [
  { from: 0, to: 1 },
  { from: 1, to: 2 },
  { from: 2, to: 3 },
  { from: 4, to: 5 },
  { from: 5, to: 6 },
  { from: 1, to: 5 },
];

export default function DataPlatformCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const conduits: Conduit[] = [
      { yRatio: 0.22, amp: 24, freq: 0.004, phase: 0.0, color: "#38bdf8", packetT: 0.1, packetSpeed: 0.0016 },
      { yRatio: 0.46, amp: 32, freq: 0.0032, phase: 1.7, color: "#3b82f6", packetT: 0.45, packetSpeed: 0.0012 },
      { yRatio: 0.68, amp: 26, freq: 0.0038, phase: 3.1, color: "#8b5cf6", packetT: 0.72, packetSpeed: 0.0014 },
      { yRatio: 0.86, amp: 18, freq: 0.0045, phase: 4.5, color: "#0ea5e9", packetT: 0.3, packetSpeed: 0.0018 },
    ];

    const tokens: FloatingToken[] = TOKENS.map((text, idx) => ({
      text,
      x: ((idx * 173) % Math.max(width, 800)) * 0.95,
      y: ((idx * 131 + 70) % Math.max(height, 600)) * 0.95,
      vx: 0.12 + (idx % 3) * 0.05,
      vy: -0.04 + (idx % 2) * 0.08,
      alpha: 0.09 + (idx % 4) * 0.02,
    }));

    const mouse = { x: width * 0.5, y: height * 0.35, active: false };
    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("resize", resize);

    let rafId = 0;
    let tick = 0;

    const drawFrame = () => {
      const isDark = themeRef.current === "dark";
      ctx.clearRect(0, 0, width, height);

      // 1. Faint Architectural Data Grid
      const gridSize = 64;
      ctx.strokeStyle = isDark ? "rgba(56, 189, 248, 0.045)" : "rgba(14, 165, 233, 0.055)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x < width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // 2. Interactive Cursor Glow
      if (mouse.active) {
        const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 320);
        if (isDark) {
          grad.addColorStop(0, "rgba(14, 165, 233, 0.13)");
          grad.addColorStop(0.5, "rgba(37, 99, 235, 0.05)");
          grad.addColorStop(1, "rgba(2, 6, 23, 0)");
        } else {
          grad.addColorStop(0, "rgba(14, 165, 233, 0.07)");
          grad.addColorStop(1, "rgba(244, 247, 251, 0)");
        }
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // 3. Ambient Airflow DAG Orchestration Graph
      const nodeCoords = DAG_NODES.map((n) => ({
        x: n.rx * width,
        y: n.ry * height,
        label: n.label,
      }));
      ctx.lineWidth = 1;
      DAG_EDGES.forEach((edge, i) => {
        const a = nodeCoords[edge.from];
        const b = nodeCoords[edge.to];
        ctx.strokeStyle = isDark ? "rgba(56, 189, 248, 0.10)" : "rgba(14, 165, 233, 0.10)";
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();

        // Traveling pulse along edge
        const pulseT = ((tick * 0.004 + i * 0.22) % 1);
        const px = a.x + (b.x - a.x) * pulseT;
        const py = a.y + (b.y - a.y) * pulseT;
        ctx.fillStyle = isDark ? "rgba(56, 189, 248, 0.45)" : "rgba(2, 132, 199, 0.35)";
        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fill();
      });

      nodeCoords.forEach((n, idx) => {
        const pulse = 0.5 + 0.5 * Math.sin(tick * 0.03 + idx);
        ctx.fillStyle = isDark ? `rgba(56, 189, 248, ${0.14 + pulse * 0.12})` : "rgba(14, 165, 233, 0.15)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = isDark ? "rgba(56, 189, 248, 0.16)" : "rgba(14, 165, 233, 0.18)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, 8 + pulse * 4, 0, Math.PI * 2);
        ctx.stroke();
      });

      // 4. ETL Pipeline Conduits & Traveling Data Packets
      conduits.forEach((c) => {
        const baseY = c.yRatio * height;
        ctx.strokeStyle = isDark ? "rgba(56, 189, 248, 0.09)" : "rgba(14, 165, 233, 0.09)";
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        for (let x = 0; x <= width; x += 28) {
          const y = baseY + Math.sin(x * c.freq + c.phase + tick * 0.008) * c.amp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Glowing packet along conduit
        const px = c.packetT * width;
        const py = baseY + Math.sin(px * c.freq + c.phase + tick * 0.008) * c.amp;
        const pGrad = ctx.createRadialGradient(px, py, 0, px, py, 16);
        pGrad.addColorStop(0, c.color);
        pGrad.addColorStop(1, "rgba(56, 189, 248, 0)");
        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.arc(px, py, 16, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fill();

        c.packetT = (c.packetT + c.packetSpeed) % 1;
      });

      // 5. Floating SQL / Data Engineering Tokens
      ctx.font = '500 11px "JetBrains Mono", ui-monospace, monospace';
      tokens.forEach((t) => {
        ctx.fillStyle = isDark
          ? `rgba(148, 163, 184, ${t.alpha})`
          : `rgba(15, 23, 42, ${t.alpha * 0.65})`;
        ctx.fillText(t.text, t.x, t.y);
        t.x += t.vx;
        t.y += t.vy;
        if (t.x > width + 80) t.x = -80;
        if (t.y < -20) t.y = height + 20;
        if (t.y > height + 20) t.y = -20;
      });

      tick += 1;
    };

    drawFrame();
    if (!prefersReducedMotion) {
      const loop = () => {
        drawFrame();
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
