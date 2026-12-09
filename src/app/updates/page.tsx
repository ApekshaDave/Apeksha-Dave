import { updatesData } from '@/lib/updates';
import { MapPin, ArrowUpRight, Sparkles } from 'lucide-react';

export const metadata = {
  title: 'Updates & Events — Apeksha Dave',
  description: 'Chronological activity feed mixing upcoming talks, startup milestones, and in-progress research.',
};

export default function UpdatesPage() {
  return (
    <div className="space-y-10 max-w-3xl mx-auto">
      {/* Page Header */}
      <div className="space-y-3 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#EFE8FC] via-[#FAF6FF] to-[#FFF2F8] dark:from-[#261D3A] dark:via-[#201830] dark:to-[#291B33] border border-[#E2D4FA] dark:border-[#3A2E54]">
        <span className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-[#7D58C9] dark:text-[#C4B5FD]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Timeline &amp; Log</span>
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#2E2042] dark:text-[#F5F0FF]">
          Updates &amp; Events <span className="text-[#9B7CE3] font-normal">♡</span>
        </h1>
        <p className="text-[#5A4E6E] dark:text-[#C5BADB] text-sm sm:text-base">
          A continuous running log of upcoming talks, paper preprints, startup milestones, and active research projects.
        </p>
      </div>

      {/* Running Timeline Feed */}
      <div className="relative pl-6 sm:pl-8 space-y-10 before:absolute before:left-2 sm:before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#E2D4FA] dark:before:bg-[#34284D]">
        {updatesData.map((item) => (
          <div key={item.id} className="relative space-y-3 group">
            {/* Timeline Dot */}
            <div
              className={`absolute -left-[27px] sm:-left-[35px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-[#F8F5FF] dark:border-[#14101D] ${
                item.type === 'Upcoming'
                  ? 'bg-[#F29BC0] ring-2 ring-[#FAD6E5] dark:ring-[#4D243C]'
                  : item.type === 'In Progress'
                  ? 'bg-[#9B7CE3] ring-2 ring-[#E2D4FA] dark:ring-[#3A2E54]'
                  : 'bg-emerald-500 ring-2 ring-emerald-200 dark:ring-emerald-900/50'
              }`}
            />

            {/* Date & Type Badge Header */}
            <div className="flex flex-wrap items-center gap-3">
              <time className="text-xs font-semibold uppercase tracking-wider text-[#7B6B96] dark:text-[#A99BC8]">
                {item.displayDate}
              </time>

              <span
                className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                  item.type === 'Upcoming'
                    ? 'bg-[#FFF0F6] text-[#9D3B72] dark:bg-[#352038] dark:text-[#F5A8D0]'
                    : item.type === 'In Progress'
                    ? 'bg-[#EFE8FC] text-[#5C3B88] dark:bg-[#2C2142] dark:text-[#D8C7FC]'
                    : 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-300'
                }`}
              >
                {item.type}
              </span>
            </div>

            {/* Content Card */}
            <div className="p-6 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] space-y-3 shadow-sm hover:border-[#B89CF8] dark:hover:border-[#7D58C9] transition-all">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2E2042] dark:text-[#F5F0FF] leading-snug">
                {item.title}
              </h2>

              <p className="text-sm text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed">
                {item.description}
              </p>

              {item.location && (
                <div className="flex items-center space-x-1.5 text-xs text-[#695B82] dark:text-[#B6ABD0] pt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#7D58C9] dark:text-[#C4B5FD]" />
                  <span>{item.location}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#EFE8FA] dark:border-[#2E2442]">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#F4EEFF] dark:bg-[#281F3D] text-[#5C3B88] dark:text-[#D8C7FC] font-medium"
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
                    className="inline-flex items-center space-x-1 text-xs font-semibold text-[#7D58C9] dark:text-[#C4B5FD] hover:underline"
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
