'use client';

import { useEffect, useState } from 'react';

export function LiquidEntrance() {
  const [phase, setPhase] = useState<'enter' | 'exit' | 'done'>('enter');

  useEffect(() => {
    try {
      const hasVisited = sessionStorage.getItem('apeksha_corner_visited');
      if (hasVisited) {
        setPhase('done');
        return;
      }
      sessionStorage.setItem('apeksha_corner_visited', '1');
    } catch {
      // Ignore storage access errors in restricted environments
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setPhase('done');
      return;
    }

    const exitTimer = window.setTimeout(() => {
      setPhase('exit');
    }, 650);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 1650);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] pointer-events-none transition-transform duration-[950ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === 'exit' ? '-translate-y-[118%]' : 'translate-y-0'
      }`}
    >
      {/* Main pastel lavender liquid curtain */}
      <div className="relative w-full h-full bg-gradient-to-br from-[#F3ECFF] via-[#EAE0FA] to-[#FFEBF4] dark:from-[#1B1429] dark:via-[#261B3B] dark:to-[#181124] flex flex-col items-center justify-center overflow-hidden">
        {/* Soft liquid blobs inside curtain */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#D8C7FC]/55 dark:bg-[#5C3B88]/30 blur-3xl animate-pulse" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#FAD6E5]/55 dark:bg-[#9B7CE3]/25 blur-3xl animate-pulse" />

        {/* Center cute crest */}
        <div
          className={`relative z-10 flex flex-col items-center space-y-3 transition-all duration-500 ${
            phase === 'exit' ? 'opacity-0 -translate-y-4 scale-95' : 'opacity-100 translate-y-0 scale-100'
          }`}
        >
          <div className="w-14 h-14 rounded-full bg-white/85 dark:bg-[#2C2142] border-2 border-[#D8C7FC] dark:border-[#6D4EA6] shadow-lg flex items-center justify-center">
            <span className="font-display text-2xl text-[#7D58C9] dark:text-[#D8C7FC]">♡</span>
          </div>
          <p className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#2E2042] dark:text-[#F5F0FF]">
            Apeksha&apos;s Developer Corner
          </p>
        </div>
      </div>

      {/* Organic curved SVG liquid wave skirt hanging at the bottom edge */}
      <div className="absolute left-0 right-0 -bottom-24 h-28 w-[200%] overflow-hidden">
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="w-full h-full animate-liquidWave"
        >
          <path
            d="M0,40 C180,140 360,-20 540,60 C720,140 900,0 1080,70 C1260,140 1350,40 1440,55 L1440,0 L0,0 Z"
            className="fill-[#D8C7FC]/70 dark:fill-[#3A2B59]/70"
          />
          <path
            d="M0,30 C220,110 420,-10 660,55 C900,120 1120,-5 1440,50 L1440,0 L0,0 Z"
            className="fill-[#EDE4FD] dark:fill-[#261B3B]"
          />
        </svg>
      </div>
    </div>
  );
}
