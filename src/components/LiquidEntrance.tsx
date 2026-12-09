'use client';

import { useEffect, useRef, useState } from 'react';

interface Droplet {
  t: number;
  offset: number;
  radius: number;
  speed: number;
  phase: number;
}

export function LiquidEntrance() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    try {
      const hasVisited = sessionStorage.getItem('apeksha_corner_visited');
      if (hasVisited) {
        setVisible(false);
        return;
      }
      sessionStorage.setItem('apeksha_corner_visited', '1');
    } catch {
      // Ignore storage access errors
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      setVisible(false);
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setVisible(false);
      return;
    }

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
    window.addEventListener('resize', resize);

    const isDark = document.documentElement.classList.contains('dark');

    // Organic surface-tension droplets trailing the receding diagonal meniscus
    const droplets: Droplet[] = Array.from({ length: 14 }, (_, i) => ({
      t: (i + 0.5) / 14,
      offset: 18 + (i % 5) * 18,
      radius: 4 + (i % 4) * 3.2,
      speed: 0.7 + (i % 3) * 0.35,
      phase: i * 1.37,
    }));

    const duration = 1550; // ms
    const holdDuration = 180; // ms brief initial full-screen liquid ripple before diagonal sweep
    let startTime: number | null = null;
    let rafId = 0;

    // Smooth viscous easing
    const easeInOutQuart = (x: number) =>
      x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;

    const drawLiquidLayer = (
      progress: number,
      timeSec: number,
      lag: number,
      ampScale: number,
      fillStyle: string | CanvasGradient,
      withHighlight: boolean
    ) => {
      const p = Math.max(0, Math.min(1, progress - lag));
      const eased = easeInOutQuart(p);

      // Diagonal projection: vector u = (width, height) normalized -> sweep across entire screen diagonal
      const diag = Math.hypot(width, height);
      const ux = width / diag;
      const uy = height / diag;
      // Perpendicular vector along the diagonal wave crest
      const px = -uy;
      const py = ux;

      // Sweeps diagonally from full coverage (-0.25 * diag) past +1.25 * diag (top-left -> bottom-right drain)
      const edgePos = -0.22 * diag + eased * (diag * 1.48);

      // Wave amplitude grows as the liquid moves and settles near edges
      const motionEnvelope = Math.sin(Math.min(1, p) * Math.PI) * 0.75 + 0.35;
      const baseAmp = Math.min(width, height) * 0.085 * ampScale * motionEnvelope;

      const steps = 72;
      const span = diag * 1.4;

      ctx.beginPath();

      // Build organic multi-harmonic wave along the diagonal edge
      const points: { x: number; y: number }[] = [];
      for (let i = 0; i <= steps; i++) {
        const s = -span * 0.5 + (i / steps) * span;
        const normS = i / steps;

        const w1 = Math.sin(normS * Math.PI * 3.2 + timeSec * 4.4 + lag * 8) * baseAmp;
        const w2 = Math.sin(normS * Math.PI * 6.5 - timeSec * 6.1 + lag * 4) * (baseAmp * 0.42);
        const w3 = Math.cos(normS * Math.PI * 11.0 + timeSec * 8.2) * (baseAmp * 0.16);
        const displacement = w1 + w2 + w3;

        const cx = width * 0.5 + ux * (edgePos - diag * 0.5 + displacement) + px * s;
        const cy = height * 0.5 + uy * (edgePos - diag * 0.5 + displacement) + py * s;
        points.push({ x: cx, y: cy });

        if (i === 0) ctx.moveTo(cx, cy);
        else ctx.lineTo(cx, cy);
      }

      // Close polygon covering the remaining diagonal corner (bottom-right)
      const farCornerDist = diag * 1.8;
      const last = points[points.length - 1];
      const first = points[0];
      ctx.lineTo(last.x + ux * farCornerDist, last.y + uy * farCornerDist);
      ctx.lineTo(first.x + ux * farCornerDist, first.y + uy * farCornerDist);
      ctx.closePath();

      ctx.fillStyle = fillStyle;
      ctx.fill();

      // Glossy specular sheen along the curved meniscus
      if (withHighlight && p > 0.02 && p < 0.96) {
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i < points.length; i++) {
          const pt = points[i];
          const hx = pt.x + ux * 6;
          const hy = pt.y + uy * 6;
          if (i === 0) ctx.moveTo(hx, hy);
          else ctx.lineTo(hx, hy);
        }
        ctx.strokeStyle = isDark
          ? 'rgba(233, 223, 254, 0.35)'
          : 'rgba(255, 255, 255, 0.72)';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Secondary soft inner caustic glow
        ctx.strokeStyle = isDark
          ? 'rgba(184, 156, 248, 0.25)'
          : 'rgba(155, 124, 227, 0.28)';
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.restore();
      }

      // Viscous trailing droplets behind the receding edge
      if (withHighlight && p > 0.08 && p < 0.92) {
        for (const d of droplets) {
          const s = -span * 0.38 + d.t * (span * 0.76);
          const trail =
            d.offset *
            (0.6 + Math.sin(p * Math.PI) * 1.4) *
            (0.85 + 0.15 * Math.sin(timeSec * 5 + d.phase));
          const waveAtD =
            Math.sin(d.t * Math.PI * 3.2 + timeSec * 4.4 + lag * 8) * baseAmp;

          const dx =
            width * 0.5 +
            ux * (edgePos - diag * 0.5 + waveAtD - trail) +
            px * s;
          const dy =
            height * 0.5 +
            uy * (edgePos - diag * 0.5 + waveAtD - trail) +
            py * s;

          const r = d.radius * Math.sin(p * Math.PI);
          if (r > 0.6) {
            ctx.beginPath();
            ctx.ellipse(
              dx,
              dy,
              r * 1.25,
              r * 0.85,
              Math.atan2(uy, ux),
              0,
              Math.PI * 2
            );
            ctx.fillStyle = isDark
              ? 'rgba(184, 156, 248, 0.45)'
              : 'rgba(196, 173, 247, 0.65)';
            ctx.fill();

            // Tiny highlight glint inside droplet
            ctx.beginPath();
            ctx.arc(dx - r * 0.25, dy - r * 0.25, Math.max(0.8, r * 0.28), 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
            ctx.fill();
          }
        }
      }
    };

    const render = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const timeSec = elapsed / 1000;
      const sweepElapsed = Math.max(0, elapsed - holdDuration);
      const rawProgress = Math.min(1.09, sweepElapsed / duration);

      ctx.clearRect(0, 0, width, height);

      // Layer 1 (trailing deepest pastel lavender/blush film behind main curtain)
      const grad1 = ctx.createLinearGradient(0, 0, width, height);
      if (isDark) {
        grad1.addColorStop(0, 'rgba(92, 59, 136, 0.55)');
        grad1.addColorStop(1, 'rgba(155, 124, 227, 0.5)');
      } else {
        grad1.addColorStop(0, 'rgba(216, 199, 252, 0.65)');
        grad1.addColorStop(1, 'rgba(250, 214, 229, 0.65)');
      }
      drawLiquidLayer(rawProgress, timeSec, 0.08, 1.3, grad1, false);

      // Layer 2 (mid viscous lilac wave)
      const grad2 = ctx.createLinearGradient(0, height, width, 0);
      if (isDark) {
        grad2.addColorStop(0, 'rgba(43, 30, 69, 0.85)');
        grad2.addColorStop(1, 'rgba(71, 44, 107, 0.85)');
      } else {
        grad2.addColorStop(0, 'rgba(233, 223, 254, 0.88)');
        grad2.addColorStop(1, 'rgba(255, 235, 244, 0.88)');
      }
      drawLiquidLayer(rawProgress, timeSec, 0.04, 1.15, grad2, false);

      // Layer 3 (primary glossy surface-tension liquid curtain)
      const grad3 = ctx.createLinearGradient(0, 0, width, height);
      if (isDark) {
        grad3.addColorStop(0, '#1B1429');
        grad3.addColorStop(0.5, '#2A1E42');
        grad3.addColorStop(1, '#3D2963');
      } else {
        grad3.addColorStop(0, '#F5EEFF');
        grad3.addColorStop(0.5, '#EAE0FA');
        grad3.addColorStop(1, '#FCE8F3');
      }
      drawLiquidLayer(rawProgress, timeSec, 0, 1.0, grad3, true);

      if (rawProgress < 1.09) {
        rafId = window.requestAnimationFrame(render);
      } else {
        setVisible(false);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  if (!visible) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] pointer-events-none"
    />
  );
}
