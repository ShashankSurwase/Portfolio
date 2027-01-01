"use client";
import { useEffect, useRef } from "react";

interface LatLon {
  lat: number;
  lon: number;
  bright?: boolean;
}

// Continental & coastal city-light clusters (North America, Europe, Africa, South America, Asia)
const CONTINENT_CLUSTERS: { latMin: number; latMax: number; lonMin: number; lonMax: number; count: number; coastal?: boolean }[] = [
  // North America (East/West/Central)
  { latMin: 26, latMax: 52, lonMin: -124, lonMax: -70, count: 95 },
  { latMin: 18, latMax: 28, lonMin: -104, lonMax: -84, count: 24 },
  // Europe (UK, Western/Central/Southern Europe)
  { latMin: 37, latMax: 58, lonMin: -9, lonMax: 32, count: 110, coastal: true },
  // Africa (North, West Coast, East, South)
  { latMin: 22, latMax: 36, lonMin: -12, lonMax: 34, count: 48, coastal: true },
  { latMin: 4, latMax: 16, lonMin: -17, lonMax: 42, count: 42 },
  { latMin: -34, latMax: 4, lonMin: 10, lonMax: 40, count: 55 },
  // South America (Atlantic coast & Andean arc)
  { latMin: -36, latMax: 10, lonMin: -78, lonMax: -36, count: 65, coastal: true },
  // Middle East & Western India (connecting orbital limb)
  { latMin: 12, latMax: 34, lonMin: 36, lonMax: 78, count: 58, coastal: true },
];

function seededRandom(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function generateContinentPoints(): LatLon[] {
  const pts: LatLon[] = [];
  let s = 1;
  for (const c of CONTINENT_CLUSTERS) {
    for (let i = 0; i < c.count; i++) {
      s += 1;
      const lat = c.latMin + seededRandom(s * 1.3) * (c.latMax - c.latMin);
      const lon = c.lonMin + seededRandom(s * 2.7) * (c.lonMax - c.lonMin);
      const bright = Boolean(c.coastal && seededRandom(s * 3.1) > 0.68) || seededRandom(s * 4.7) > 0.86;
      pts.push({ lat, lon, bright });
    }
  }
  return pts;
}

const CITY_HUBS: (LatLon & { tag?: string })[] = [
  { lat: 40.7, lon: -74.0, bright: true, tag: "data_stream_active" }, // New York
  { lat: 51.5, lon: -0.1, bright: true, tag: "etl_pipeline_ready" }, // London
  { lat: 50.1, lon: 8.7, bright: true, tag: "redshift_connected" }, // Frankfurt
  { lat: 25.2, lon: 55.3, bright: true, tag: "aws_cloud_ingress" }, // Dubai / Middle East
  { lat: 19.0, lon: 72.8, bright: true, tag: "direct_telemetry" }, // India
  { lat: 6.5, lon: 3.4, bright: true }, // Lagos / Atlantic hub
  { lat: -23.5, lon: -46.6, bright: true, tag: "ssh_connect" }, // Sao Paulo / Atlantic
  { lat: 37.7, lon: -122.4, bright: true }, // San Francisco
];

const ARC_LINKS: [number, number][] = [
  [0, 1], // NY -> London
  [1, 2], // London -> Frankfurt
  [2, 3], // Frankfurt -> Dubai
  [3, 4], // Dubai -> India
  [1, 5], // London -> Lagos
  [0, 6], // NY -> Sao Paulo
  [5, 6], // Lagos -> Sao Paulo
  [0, 7], // NY -> SF
  [2, 5], // Frankfurt -> Lagos
  [4, 2], // India -> Frankfurt
];

export default function OrbitalEarthBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const continentPts = generateContinentPoints();

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animId = 0;
    let inView = true;

    const particles = Array.from({ length: 58 }, (_, i) => ({
      t: seededRandom(i + 11),
      speed: 0.00055 + seededRandom(i + 71) * 0.0009,
      spread: (seededRandom(i + 131) - 0.5) * 0.9,
      size: 0.9 + seededRandom(i + 193) * 1.4,
      color: i % 3 === 0 ? "#2dd4bf" : i % 2 === 0 ? "#38bdf8" : "#60a5fa",
    }));

    const stars = Array.from({ length: 52 }, (_, i) => ({
      x: seededRandom(i * 3.7 + 19),
      y: seededRandom(i * 5.3 + 41),
      r: 0.6 + seededRandom(i * 2.1 + 7) * 1.2,
      alpha: 0.16 + seededRandom(i * 4.3 + 3) * 0.45,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const project = (
      latDeg: number,
      lonDeg: number,
      rotLon: number,
      tiltLat: number,
      cx: number,
      cy: number,
      R: number,
      altScale = 1
    ) => {
      const lat = (latDeg * Math.PI) / 180;
      const lon = ((lonDeg + rotLon) * Math.PI) / 180;
      const tilt = (tiltLat * Math.PI) / 180;

      const x0 = Math.cos(lat) * Math.sin(lon);
      const y0 = Math.sin(lat);
      const z0 = Math.cos(lat) * Math.cos(lon);

      // Apply slight downward pitch tilt so North America / Atlantic / Europe / Africa frame clearly
      const y1 = y0 * Math.cos(tilt) - z0 * Math.sin(tilt);
      const z1 = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);

      return {
        x: cx + x0 * R * altScale,
        y: cy - y1 * R * altScale,
        z: z1,
      };
    };

    const drawHudTag = (x: number, y: number, label: string, alignRight: boolean) => {
      ctx.save();
      ctx.font = "500 10.5px 'JetBrains Mono', ui-monospace, monospace";
      const padX = 8;
      const boxH = 20;
      const textW = ctx.measureText(label).width;
      const boxW = textW + padX * 2;
      const bx = alignRight ? x - boxW : x;
      const by = y - boxH / 2;

      ctx.fillStyle = "rgba(4, 12, 32, 0.78)";
      ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(bx, by, boxW, boxH, 5);
      ctx.fill();
      ctx.stroke();

      // Tiny active status dot
      ctx.fillStyle = "#2dd4bf";
      ctx.beginPath();
      ctx.arc(bx + 5, y, 1.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(224, 242, 254, 0.90)";
      ctx.fillText(label, bx + padX + 2, y + 3.5);
      ctx.restore();
    };

    let rotOffset = 18; // Frames Atlantic / Americas / Europe / Africa nicely
    let time = 0;

    const render = () => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle deep indigo-blue nebula ambience leaving upper-left dark & clean for UI
      const nebula = ctx.createRadialGradient(width * 0.85, height * 0.86, 20, width * 0.85, height * 0.86, width * 0.72);
      nebula.addColorStop(0, "rgba(14, 165, 233, 0.22)");
      nebula.addColorStop(0.35, "rgba(37, 99, 235, 0.14)");
      nebula.addColorStop(0.68, "rgba(49, 46, 129, 0.08)");
      nebula.addColorStop(1, "rgba(2, 6, 23, 0)");
      ctx.fillStyle = nebula;
      ctx.fillRect(0, 0, width, height);

      // Subtle micro-grid along right/lower space fading toward upper-left
      ctx.save();
      ctx.strokeStyle = "rgba(56, 189, 248, 0.035)";
      ctx.lineWidth = 1;
      const step = 48;
      for (let gx = width * 0.35; gx < width; gx += step) {
        ctx.beginPath();
        ctx.moveTo(gx, height * 0.2);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = height * 0.25; gy < height; gy += step) {
        ctx.beginPath();
        ctx.moveTo(width * 0.35, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }
      ctx.restore();

      // Deep space stars
      for (const s of stars) {
        ctx.fillStyle = `rgba(186, 230, 253, ${s.alpha})`;
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Globe placement: bottom-right corner
      const isMobile = width < 768;
      const R = isMobile ? Math.min(width * 0.42, 190) : Math.min(width * 0.28, height * 0.44, 290);
      const cx = isMobile ? width * 0.88 : width * 0.86;
      const cy = isMobile ? height * 0.90 : height * 0.86;
      const tiltLat = 20;

      // 2. Sweeping orbital trails & particle streams curving outward toward upper-left
      ctx.save();
      for (let ring = 0; ring < 2; ring++) {
        ctx.beginPath();
        ctx.ellipse(
          cx - ring * 18,
          cy - ring * 10,
          R * (1.28 + ring * 0.22),
          R * (0.42 + ring * 0.12),
          (-24 * Math.PI) / 180,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle = ring === 0 ? "rgba(56, 189, 248, 0.26)" : "rgba(45, 212, 191, 0.14)";
        ctx.lineWidth = ring === 0 ? 1.2 : 1;
        ctx.setLineDash(ring === 1 ? [4, 7] : []);
        ctx.stroke();
      }
      ctx.restore();

      for (const p of particles) {
        if (!prefersReduced) {
          p.t = (p.t + p.speed) % 1;
        }
        const progress = p.t;
        const startX = cx - R * 0.55;
        const startY = cy - R * 0.65;
        const endX = width * 0.12;
        const endY = height * 0.14;
        const ctrlX = cx - R * 1.45;
        const ctrlY = cy - R * (1.15 + p.spread * 0.45);
        const inv = 1 - progress;
        const px = inv * inv * startX + 2 * inv * progress * ctrlX + progress * progress * endX;
        const py = inv * inv * startY + 2 * inv * progress * ctrlY + progress * progress * endY;
        const fade = Math.sin(progress * Math.PI) * 0.55;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = fade;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 3. Planet Atmospheric Limb Glow & Dark Obsidian Core
      const outerHalo = ctx.createRadialGradient(cx, cy, R * 0.85, cx, cy, R * 1.26);
      outerHalo.addColorStop(0, "rgba(56, 189, 248, 0.34)");
      outerHalo.addColorStop(0.45, "rgba(14, 165, 233, 0.16)");
      outerHalo.addColorStop(1, "rgba(2, 6, 23, 0)");
      ctx.fillStyle = outerHalo;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.26, 0, Math.PI * 2);
      ctx.fill();

      const sphereGrad = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.35, R * 0.1, cx, cy, R);
      sphereGrad.addColorStop(0, "rgba(10, 32, 74, 0.92)");
      sphereGrad.addColorStop(0.65, "rgba(4, 16, 42, 0.96)");
      sphereGrad.addColorStop(1, "rgba(2, 8, 24, 0.98)");
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // Atmospheric rim stroke
      ctx.strokeStyle = "rgba(56, 189, 248, 0.55)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // 4. Holographic Latitude & Longitude Graticule Lines (clipped inside globe)
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R - 1, 0, Math.PI * 2);
      ctx.clip();

      ctx.strokeStyle = "rgba(56, 189, 248, 0.12)";
      ctx.lineWidth = 0.8;
      for (let lat = -60; lat <= 60; lat += 20) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 6) {
          const pt = project(lat, lon, rotOffset, tiltLat, cx, cy, R);
          if (pt.z > -0.05) {
            if (!started) {
              ctx.moveTo(pt.x, pt.y);
              started = true;
            } else {
              ctx.lineTo(pt.x, pt.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }
      for (let lon = 0; lon < 360; lon += 24) {
        ctx.beginPath();
        let started = false;
        for (let lat = -85; lat <= 85; lat += 6) {
          const pt = project(lat, lon, rotOffset, tiltLat, cx, cy, R);
          if (pt.z > -0.05) {
            if (!started) {
              ctx.moveTo(pt.x, pt.y);
              started = true;
            } else {
              ctx.lineTo(pt.x, pt.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // 5. Continental City Light Meshes (Cyan / Electric Blue / Aquamarine)
      for (const p of continentPts) {
        const pt = project(p.lat, p.lon, rotOffset, tiltLat, cx, cy, R);
        if (pt.z <= 0.05) continue;
        const depthAlpha = Math.min(1, pt.z * 1.25);
        if (p.bright) {
          ctx.fillStyle = `rgba(45, 212, 191, ${0.85 * depthAlpha})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.85, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(56, 189, 248, ${0.46 * depthAlpha})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      // 6. Luminous Bezier Data Trajectories & Hub Cities
      const projectedHubs = CITY_HUBS.map((h) => ({
        ...h,
        p: project(h.lat, h.lon, rotOffset, tiltLat, cx, cy, R),
      }));

      ARC_LINKS.forEach(([ai, bi], idx) => {
        const a = projectedHubs[ai];
        const b = projectedHubs[bi];
        if (a.p.z < -0.15 && b.p.z < -0.15) return;

        const midLat = (a.lat + b.lat) / 2;
        const midLon = (a.lon + b.lon) / 2;
        const midP = project(midLat, midLon, rotOffset, tiltLat, cx, cy, R, 1.24);

        ctx.strokeStyle = idx % 2 === 0 ? "rgba(56, 189, 248, 0.58)" : "rgba(45, 212, 191, 0.48)";
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(a.p.x, a.p.y);
        ctx.quadraticCurveTo(midP.x, midP.y, b.p.x, b.p.y);
        ctx.stroke();

        // Animated telemetry packet traveling along arc
        if (!prefersReduced) {
          const t = (time * 0.42 + idx * 0.17) % 1;
          const inv = 1 - t;
          const px = inv * inv * a.p.x + 2 * inv * t * midP.x + t * t * b.p.x;
          const py = inv * inv * a.p.y + 2 * inv * t * midP.y + t * t * b.p.y;
          ctx.fillStyle = "#ffffff";
          ctx.shadowColor = "#38bdf8";
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(px, py, 2.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      // Sparking city hubs + HUD tags (hidden on tiny narrow screens to avoid clutter)
      const hudPositions: { label: string; x: number; y: number; ax: number; ay: number; alignRight: boolean }[] = [
        { label: "etl_pipeline_ready", x: cx - R * 1.18, y: cy - R * 1.04, ax: cx - R * 0.72, ay: cy - R * 0.68, alignRight: true },
        { label: "ssh_connect", x: cx - R * 1.38, y: cy - R * 0.42, ax: cx - R * 0.94, ay: cy - R * 0.25, alignRight: true },
        { label: "data_stream_active", x: cx - R * 0.34, y: cy - R * 1.24, ax: cx - R * 0.18, ay: cy - R * 0.92, alignRight: true },
        { label: "redshift_connected", x: cx + R * 0.08, y: cy - R * 1.06, ax: cx + R * 0.02, ay: cy - R * 0.74, alignRight: false },
        { label: "aws_cloud_ingress", x: cx - R * 1.22, y: cy + R * 0.18, ax: cx - R * 0.88, ay: cy + R * 0.06, alignRight: true },
        { label: "direct_telemetry", x: cx + R * 0.22, y: cy - R * 0.48, ax: cx + R * 0.18, ay: cy - R * 0.32, alignRight: false },
      ];

      for (const h of projectedHubs) {
        if (h.p.z <= 0) continue;
        ctx.fillStyle = "rgba(56, 189, 248, 0.30)";
        ctx.beginPath();
        ctx.arc(h.p.x, h.p.y, 5.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(h.p.x, h.p.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!isMobile) {
        for (const hud of hudPositions) {
          if (hud.x < 12 || hud.y < 16 || hud.x > width - 12 || hud.y > height - 16) continue;
          ctx.strokeStyle = "rgba(56, 189, 248, 0.42)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(hud.ax, hud.ay);
          ctx.lineTo(hud.x, hud.y);
          ctx.stroke();

          ctx.fillStyle = "#38bdf8";
          ctx.beginPath();
          ctx.arc(hud.ax, hud.ay, 2.3, 0, Math.PI * 2);
          ctx.fill();

          drawHudTag(hud.x, hud.y, hud.label, hud.alignRight);
        }
      }

      if (!prefersReduced) {
        rotOffset = (rotOffset + 0.045) % 360;
        time += 0.016;
      }
    };

    const tick = () => {
      if (inView) render();
      if (!prefersReduced) {
        animId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    render();
    if (!prefersReduced) {
      animId = window.requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-0"
    />
  );
}
