'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-10 h-10 rounded-full bg-[#EFE9FC] dark:bg-[#271F3A] opacity-60" />
    );
  }

  const isDark = resolvedTheme === 'dark';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="w-10 h-10 rounded-full flex items-center justify-center bg-[#EFE9FC] hover:bg-[#E4D8FA] dark:bg-[#271F3A] dark:hover:bg-[#352A4E] text-[#4C3570] dark:text-[#D8C7FC] border border-[#E4D9FA] dark:border-[#3A2E54] transition-all duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-lavender-400"
      aria-label="Toggle Theme"
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-amber-300 transition-transform duration-200 hover:rotate-45" />
      ) : (
        <Moon className="w-4 h-4 fill-[#4C3570] text-[#4C3570] transition-transform duration-200 hover:-rotate-12" />
      )}
    </button>
  );
}
