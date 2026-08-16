import { updatesData } from '@/lib/updates';
import { Calendar, MapPin, ExternalLink, Activity, ArrowUpRight } from 'lucide-react';

export const metadata = {
  title: 'Updates & Events — Apeksha Dave',
  description: 'Chronological activity feed mixing upcoming talks, startup milestones, and in-progress research.',
};

export default function UpdatesPage() {
  return (
    <div className="space-y-10 max-w-3xl mx-auto">
      {/* Page Header */}
      <div className="space-y-3 border-b border-[#E8E2D8] dark:border-[#2D2D2D] pb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-navy-700 dark:text-navy-accent font-sans">
          Timeline & Log
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-stone-900 dark:text-stone-100">
          Updates & Events
        </h1>
        <p className="text-stone-600 dark:text-stone-300 text-base">
          A continuous running log of upcoming talks, paper preprints, startup milestones, and active research projects.
        </p>
      </div>

      {/* Running Timeline Feed */}
      <div className="relative pl-6 sm:pl-8 space-y-10 before:absolute before:left-2 sm:before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#E8E2D8] dark:before:bg-[#2D2D2D]">
        {updatesData.map((item) => (
          <div key={item.id} className="relative space-y-3 group">
            {/* Timeline Dot */}
            <div
              className={`absolute -left-[27px] sm:-left-[35px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-[#FAF7F2] dark:border-[#1A1A1A] ${
                item.type === 'Upcoming'
                  ? 'bg-amber-500 ring-2 ring-amber-200 dark:ring-amber-900/50'
                  : item.type === 'In Progress'
                  ? 'bg-blue-500 ring-2 ring-blue-200 dark:ring-blue-900/50'
                  : 'bg-emerald-500 ring-2 ring-emerald-200 dark:ring-emerald-900/50'
              }`}
            />

            {/* Date & Type Badge Header */}
            <div className="flex flex-wrap items-center gap-3">
              <time className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 font-sans">
                {item.displayDate}
              </time>

              <span
                className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md ${
                  item.type === 'Upcoming'
                    ? 'bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-300'
                    : item.type === 'In Progress'
                    ? 'bg-blue-100 text-blue-900 dark:bg-blue-900/40 dark:text-blue-300'
                    : 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-300'
                }`}
              >
                {item.type}
              </span>
            </div>

            {/* Content Card */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] space-y-3 shadow-sm hover:border-stone-400 dark:hover:border-stone-600 transition-all">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100 leading-snug">
                {item.title}
              </h2>

              <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                {item.description}
              </p>

              {item.location && (
                <div className="flex items-center space-x-1.5 text-xs text-stone-500 dark:text-stone-400 pt-1">
                  <MapPin className="w-3.5 h-3.5 text-navy-700 dark:text-navy-accent" />
                  <span>{item.location}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-stone-100 dark:border-stone-800">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2 py-0.5 rounded bg-[#F0EAE1] dark:bg-[#2D2D2D] text-stone-700 dark:text-stone-300 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {item.link && (
                  <a
                    href={item.link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1 text-xs font-semibold text-navy-700 dark:text-navy-accent hover:underline"
                  >
                    <span>{item.link.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
