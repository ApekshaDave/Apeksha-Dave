import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Github, Sparkles, ArrowRight } from 'lucide-react';

// Orphaned route restricted until reviewed/integrated into site navigation.
const UPDATES_ROUTE_ENABLED = false;

export const metadata = {
  title: 'Engineering Journey — Apeksha Dave',
  description: 'Engineering journey log and updates on GitHub — always curious, always learning, always building.',
  robots: { index: false, follow: false },
};

export default function UpdatesPage() {
  if (!UPDATES_ROUTE_ENABLED) {
    notFound();
  }

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div className="space-y-4 p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#EFE8FC] via-[#FAF6FF] to-[#FFF2F8] dark:from-[#261D3A] dark:via-[#201830] dark:to-[#291B33] border border-[#E2D4FA] dark:border-[#3A2E54] text-center">
        <span className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-[#7D58C9] dark:text-[#C4B5FD]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Engineering Journey Log</span>
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#2E2042] dark:text-[#F5F0FF]">
          Building in Public ♡
        </h1>
        <p className="text-[#5A4E6E] dark:text-[#C5BADB] text-sm sm:text-base max-w-xl mx-auto">
          I maintain my engineering journey log, experiments, and practice code on GitHub. Always curious, always learning, always building. ✨
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <a
            href="https://github.com/ApekshaDave"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-[#5C3B88] hover:bg-[#492D70] dark:bg-[#9B7CE3] dark:hover:bg-[#B89CF8] text-white dark:text-[#14101D] text-sm font-semibold shadow-sm transition-all"
          >
            <Github className="w-4 h-4" />
            <span>Check Out My GitHub</span>
          </a>
          <Link
            href="/projects"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-white/90 dark:bg-[#1D172B] border border-[#D8C7FC] dark:border-[#3E3059] text-[#2E2042] dark:text-[#F5F0FF] text-sm font-semibold transition-all"
          >
            <span>View Projects &amp; Journey</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
