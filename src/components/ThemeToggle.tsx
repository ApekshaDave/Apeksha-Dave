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
      <button
        type="button"
        disabled
        aria-label="Toggle Theme"
        title="Toggle Theme"
        className="w-10 h-10 rounded-full flex items-center justify-center bg-[#EFE9FC] dark:bg-[#271F3A] border border-[#E4D9FA] dark:border-[#3A2E54] opacity-60 cursor-wait"
      >
        <span
          className="w-4 h-4 rounded-full bg-[#4C3570]/25 dark:bg-[#D8C7FC]/25"
          aria-hidden="true"
        />
      </button>
    );
  }

  const isDark = resolvedTheme === 'dark';

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="w-10 h-10 rounded-full flex items-center justify-center bg-[#EFE9FC] hover:bg-[#E4D8FA] dark:bg-[#271F3A] dark:hover:bg-[#352A4E] text-[#4C3570] dark:text-[#D8C7FC] border border-[#E4D9FA] dark:border-[#3A2E54] transition-all duration-200 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7CE3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F5FF] dark:focus-visible:ring-offset-[#14101D]"
      aria-pressed={isDark}
      aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-amber-300 transition-transform duration-200 hover:rotate-45" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4 fill-[#4C3570] text-[#4C3570] transition-transform duration-200 hover:-rotate-12" aria-hidden="true" />
      )}
    </button>
  );
}
