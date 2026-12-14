'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { RefreshCw, Home, AlertCircle } from 'lucide-react';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Log minimal diagnostic identifier without exposing internal details in UI
    if (error?.digest) {
      console.error('Application error digest:', error.digest);
    }
  }, [error]);

  return (
    <div className="max-w-2xl mx-auto py-10">
      <div className="p-8 sm:p-12 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] shadow-sm text-center space-y-6">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FFEBF3] dark:bg-[#2D1B2E] text-[#7D3B68] dark:text-[#F29BC0]">
          <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Unexpected Error</span>
        </div>

        <div className="space-y-2.5">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#2E2042] dark:text-[#F5F0FF]">
            Something went wrong
          </h1>
          <p className="text-sm sm:text-base text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed max-w-md mx-auto">
            An unexpected error interrupted rendering this page. You can try again or head back to the home page.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-[#5C3B88] hover:bg-[#492D70] dark:bg-[#9B7CE3] dark:hover:bg-[#B89CF8] text-white dark:text-[#14101D] text-sm font-semibold shadow-sm transition-all"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-[#F8F5FF] dark:bg-[#261D3A] border border-[#D8C7FC] dark:border-[#3E3059] text-[#2E2042] dark:text-[#F5F0FF] hover:border-[#7D58C9] text-sm font-semibold transition-colors"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
