import Link from 'next/link';
import { Home, FolderGit2, Sparkles } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto py-10">
      <div className="p-8 sm:p-12 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] shadow-sm text-center space-y-6">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EFE8FC] dark:bg-[#2A2040] text-[#5C3B88] dark:text-[#D8C7FC]">
          <Sparkles className="w-3.5 h-3.5 text-[#9B7CE3]" aria-hidden="true" />
          <span>404 · Page Not Found</span>
        </div>

        <div className="space-y-2.5">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#2E2042] dark:text-[#F5F0FF]">
            Oops, this corner is empty ♡
          </h1>
          <p className="text-sm sm:text-base text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed max-w-md mx-auto">
            The page you&apos;re looking for doesn&apos;t exist, moved, or isn&apos;t published yet.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-[#5C3B88] hover:bg-[#492D70] dark:bg-[#9B7CE3] dark:hover:bg-[#B89CF8] text-white dark:text-[#14101D] text-sm font-semibold shadow-sm transition-all"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-[#F8F5FF] dark:bg-[#261D3A] border border-[#D8C7FC] dark:border-[#3E3059] text-[#2E2042] dark:text-[#F5F0FF] hover:border-[#7D58C9] text-sm font-semibold transition-colors"
          >
            <FolderGit2 className="w-4 h-4" aria-hidden="true" />
            <span>View Projects</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
