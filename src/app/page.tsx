import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Terminal,
  Database,
  FolderGit2,
} from 'lucide-react';
import { projectsData } from '@/lib/projects';

function SparkleIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const techStack = [
  {
    name: 'C',
    icon: (
      <span className="w-4 h-4 rounded-full bg-[#5C6BC0] text-white text-[10px] font-bold flex items-center justify-center">
        C
      </span>
    ),
  },
  {
    name: 'Python',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
        <path
          fill="#3776AB"
          d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9l.01 2h4.3v.6H6.1S3 6.2 3 10.6c0 4.4 2.7 4.2 2.7 4.2h1.6v-2s-.1-2.7 2.7-2.7h4.6s2.6 0 2.6-2.5V4.4S17.6 2 11.9 2zm-2.5 1.4c.5 0 .8.4.8.8s-.4.8-.8.8-.8-.4-.8-.8.4-.8.8-.8z"
        />
        <path
          fill="#FFD43B"
          d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9l-.01-2h-4.3v-.6h5.9s3.1.3 3.1-4.1c0-4.4-2.7-4.2-2.7-4.2h-1.6v2s.1 2.7-2.7 2.7H9.4s-2.6 0-2.6 2.5v3.2S6.4 22 12.1 22zm2.5-1.4c-.5 0-.8-.4-.8-.8s.4-.8.8-.8.8.4.8.8-.4.8-.8.8z"
        />
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" />
        <path
          fill="#fff"
          d="M10.8 11.4H8.4V19H6.5v-7.6H4.1V9.8h6.7v1.6zm1.5 5.9c.6.4 1.4.6 2.2.6.9 0 1.4-.3 1.4-.9 0-.5-.4-.8-1.5-1.2-1.5-.5-2.3-1.2-2.3-2.5 0-1.5 1.2-2.5 3.1-2.5.9 0 1.7.2 2.2.5l-.5 1.5c-.4-.2-1-.4-1.7-.4-.8 0-1.2.4-1.2.8 0 .5.4.8 1.5 1.2 1.6.6 2.4 1.3 2.4 2.5 0 1.5-1.2 2.6-3.4 2.6-1 0-2-.2-2.7-.6l.5-1.6z"
        />
      </svg>
    ),
  },
  {
    name: 'React',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#38BDF8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="#38BDF8" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" fill="none" stroke="#38BDF8" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" fill="none" stroke="#38BDF8" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    name: 'Tailwind CSS',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
        <path
          fill="#38BDF8"
          d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C10.6 13.2 9.5 12 7 12z"
        />
      </svg>
    ),
  },
  {
    name: 'FastAPI',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#05998B" />
        <path fill="#fff" d="M12.7 5.5L7.5 13h4.2l-.4 5.5L16.5 11h-4.2l.4-5.5z" />
      </svg>
    ),
  },
  {
    name: 'Next.js',
    icon: (
      <span className="w-4 h-4 rounded-full bg-[#2E2042] dark:bg-[#F5F0FF] text-white dark:text-[#14101D] text-[10px] font-bold flex items-center justify-center">
        N
      </span>
    ),
  },
  {
    name: 'Node.js',
    icon: (
      <span className="w-4 h-4 rounded-full bg-[#339933] text-white text-[9px] font-bold flex items-center justify-center">
        JS
      </span>
    ),
  },
  {
    name: 'PostgreSQL',
    icon: <Database className="w-4 h-4 text-[#336791]" />,
  },
];

export default function HomePage() {
  const featuredPreview = projectsData.slice(0, 2);

  return (
    <div className="space-y-12 sm:space-y-16 relative">
      {/* HERO SECTION */}
      <section className="relative pt-2 md:pt-4 pb-2 sm:pb-4">
        {/* Subtle decorative grid on left & dots on right */}
        <div className="pointer-events-none hidden lg:block absolute -left-16 top-4 w-44 h-44 bg-corner-grid opacity-70 rounded-3xl" />
        <div className="pointer-events-none hidden lg:block absolute -right-14 bottom-24 w-28 h-28 bg-corner-dots opacity-65" />

        {/* Sparkle accents */}
        <SparkleIcon className="pointer-events-none hidden sm:block absolute left-[41%] top-8 w-5 h-5 text-[#B89CF8]/70" />
        <SparkleIcon className="pointer-events-none hidden sm:block absolute -left-8 bottom-24 w-5 h-5 text-[#B89CF8]/70" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <div className="flex items-center space-x-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#675782] dark:text-[#A99BC8]">
              <span>AI/ML • FULL-STACK • SOFTWARE DEV</span>
              <span className="h-[1px] w-12 sm:w-16 bg-[#D5C6F5] dark:bg-[#3B2E54] flex-shrink-0" />
            </div>

            <div className="space-y-1">
              <h1 className="font-display text-[34px] sm:text-5xl xl:text-[54px] font-extrabold tracking-tight text-[#2E2042] dark:text-[#F5F0FF] leading-[1.12]">
                Apeksha&apos;s
                <br />
                Developer{' '}
                <span className="text-[#7D58C9] dark:text-[#C4B5FD]">Corner</span>{' '}
                <span className="font-normal text-[#2E2042] dark:text-[#F5F0FF]">♡</span>
                <span
                  aria-hidden="true"
                  className="inline-block w-[2.5px] h-[0.88em] bg-[#4C3570] dark:bg-[#C4B5FD] ml-1.5 align-middle animate-blinkCursor rounded-full"
                />
              </h1>
            </div>

            <p className="text-base sm:text-lg text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed max-w-lg font-sans">
              Hey, I&apos;m Apeksha! I&apos;m a 2nd-year Bachelor&apos;s student in Artificial Intelligence &amp; Data Science — building full-stack web apps, backend APIs, and practical AI/ML tools from the ground up.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/projects"
                className="inline-flex items-center space-x-2.5 px-6 py-3 rounded-full bg-[#5C3B88] hover:bg-[#492D70] dark:bg-[#9B7CE3] dark:hover:bg-[#B89CF8] text-white dark:text-[#14101D] text-sm font-semibold shadow-md shadow-lavender-500/20 motion-safe:hover:-translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7CE3] focus-visible:ring-offset-2"
              >
                <Terminal className="w-4 h-4" aria-hidden="true" />
                <span>Explore Projects</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                href="/blog"
                className="inline-flex items-center space-x-2.5 px-6 py-3 rounded-full bg-white/90 hover:bg-white dark:bg-[#221A33] dark:hover:bg-[#2C2142] border border-[#3E2B5C]/60 dark:border-[#4B3B6B] text-[#2E2042] dark:text-[#F5F0FF] text-sm font-semibold shadow-sm motion-safe:hover:-translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7CE3]"
              >
                <BookOpen className="w-4 h-4 text-[#5C3B88] dark:text-[#C4B5FD]" aria-hidden="true" />
                <span>Read My Blogs</span>
              </Link>

              {/* Cute Interactive 3D Desktop Shortcut Icon */}
              <Link
                href="/projects"
                title="Open Interactive 3D Projects Desk"
                aria-label="Open interactive 3D Projects desktop"
                className="group inline-flex items-center gap-2.5 px-3 py-2 rounded-2xl bg-[#F7E9E4]/95 dark:bg-[#211B32]/95 border border-[#DDB7CE] dark:border-[#584268] shadow-sm hover:shadow-md hover:border-[#9B7CE3] dark:hover:border-[#E7B4D0] motion-safe:hover:-translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7CE3]"
              >
                <span className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-[#EDE3FC] to-[#F7E5F0] dark:from-[#342747] dark:to-[#584268] border border-white/70 dark:border-[#A477A8]/50">
                  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-[#5C3B88] dark:text-[#E7B4D0]" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.9" />
                    <path d="M8 20h8M12 16v4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                    <circle cx="8" cy="10" r="1" fill="currentColor" />
                    <path d="M11 10h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#7D58C9] dark:bg-[#E7B4D0] ring-2 ring-[#F7E9E4] dark:ring-[#211B32] animate-pulse" />
                </span>
                <span className="flex flex-col leading-tight pr-0.5">
                  <span className="text-[11px] font-mono font-bold text-[#2E2042] dark:text-[#F7E9E4] group-hover:text-[#5C3B88] dark:group-hover:text-[#E7B4D0] transition-colors">
                    3D Desk
                  </span>
                  <span className="text-[9.5px] font-mono text-[#6C588C] dark:text-[#C5BADB]">
                    Interactive ↗
                  </span>
                </span>
              </Link>
            </div>
          </div>

          {/* Right Hero Visual (Wavy Blob + Studying Cat + Speech Bubble + Floating Code Card) */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end pt-10 sm:pt-8 pb-4">
            <div className="relative w-full max-w-[460px]">
              {/* Soft outer pastel blob halo */}
              <div className="absolute -inset-2 sm:-inset-3 hero-blob-shape bg-gradient-to-tr from-[#EBDDFD] via-[#FBE9F4] to-[#E6DAFC] dark:from-[#2D2047] dark:via-[#36203F] dark:to-[#241B38] opacity-90" />

              {/* Main organic blob image container */}
              <div className="relative aspect-[16/11] w-full hero-blob-shape overflow-hidden border-[5px] border-white dark:border-[#2C2142] shadow-xl shadow-lavender-500/15 bg-[#EADDFC]">
                <Image
                  src="/images/hero-cat.jpg"
                  alt="Cute cat wearing glasses studying hard at a desk"
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 520px) calc(100vw - 40px), 460px"
                />
              </div>

              {/* Floating Speech Bubble: "let's lock in !! ♡" */}
              <div className="absolute -top-6 left-2 sm:left-8 z-20 animate-floatSlow">
                <div className="relative bg-white dark:bg-[#231B36] text-[#2E2042] dark:text-[#F5F0FF] border-2 border-[#2E2042] dark:border-[#C4B5FD] rounded-[28px] px-4 sm:px-5 py-2 sm:py-2.5 shadow-md text-center">
                  <p className="font-display font-bold text-xs sm:text-sm leading-tight">
                    let&apos;s
                    <br />
                    lock in !! <span className="text-[#7D58C9] dark:text-[#C4B5FD]">♡</span>
                  </p>
                  <span className="absolute -bottom-2 right-7 w-4 h-4 bg-white dark:bg-[#231B36] border-r-2 border-b-2 border-[#2E2042] dark:border-[#C4B5FD] rotate-45" />
                </div>
              </div>

              {/* Cute hand-drawn emphasis lines near cat ear */}
              <svg
                viewBox="0 0 40 32"
                className="hidden sm:block absolute top-2 right-28 w-8 h-7 text-[#2E2042] dark:text-[#E9DFFE] z-10 pointer-events-none"
                fill="none"
                aria-hidden="true"
              >
                <path d="M8 26L4 12M18 22L18 6M28 24L35 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>

              {/* Floating Dark Terminal Card */}
              <div className="absolute -top-3 right-0 sm:-right-4 z-20 -rotate-3 bg-[#2B223B] dark:bg-[#1A1328] text-[#EDE4FD] rounded-2xl px-3 py-2.5 sm:px-4 sm:py-3.5 shadow-xl border border-[#473863] font-mono text-[11px] sm:text-[13px] min-w-[126px] sm:min-w-[148px]">
                <div className="flex items-center space-x-1.5 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#F48FB1]" />
                  <span className="w-2 h-2 rounded-full bg-[#FCD34D]" />
                  <span className="w-2 h-2 rounded-full bg-[#86EFAC]" />
                </div>
                <div className="space-y-1 leading-snug">
                  <div className="text-[#C4B5FD]/85">&gt; study()</div>
                  <div className="text-[#C4B5FD]/85">&gt; code()</div>
                  <div className="text-[#C4B5FD]/85">&gt; build()</div>
                  <div className="flex items-center space-x-1">
                    <span className="text-[#C4B5FD]/85">&gt;</span>
                    <span className="bg-[#9B7CE3]/45 text-white px-1.5 py-0.5 rounded font-medium">
                      repeat()
                    </span>
                  </div>
                </div>
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 sm:w-5 sm:h-5 absolute -bottom-2 -right-1.5 sm:-bottom-2.5 sm:-right-2 drop-shadow"
                  aria-hidden="true"
                >
                  <path
                    d="M5 3L19 12L12.5 13.8L10.5 20L5 3Z"
                    fill="#FFFFFF"
                    stroke="#2E2042"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MY TECH STACK BAR */}
      <section className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6 py-2">
        <div className="font-display font-bold text-base text-[#2E2042] dark:text-[#F5F0FF] flex items-center space-x-2 flex-shrink-0">
          <span className="font-mono text-[#7D58C9] dark:text-[#C4B5FD]">{'//'}</span>
          <span>My Tech Stack</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {techStack.map((tech) => (
            <div
              key={tech.name}
              className="inline-flex items-center space-x-2 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-white/95 dark:bg-[#1E172E] border border-[#E8DFFA] dark:border-[#34284D] shadow-sm text-xs sm:text-sm font-semibold text-[#2E2042] dark:text-[#F5F0FF] hover:border-[#B89CF8] motion-safe:hover:-translate-y-0.5 transition-all"
            >
              {tech.icon}
              <span>{tech.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* OPEN, UNBOXED BELOW-THE-FOLD SECTION */}
      <div id="portfolio-highlights" className="space-y-12 pt-2 sm:pt-4 scroll-mt-24">
        {/* Selected Builds Preview */}
        <section className="border-t border-[#E9E0FA] dark:border-[#2E2442] pt-10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-2 text-sm font-semibold text-[#5C3B88] dark:text-[#C4B5FD]">
              <FolderGit2 className="w-4 h-4 text-[#7D58C9] dark:text-[#C4B5FD]" aria-hidden="true" />
              <span>Selected Builds</span>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center space-x-1.5 text-xs sm:text-sm font-semibold text-[#5C3B88] dark:text-[#C4B5FD] hover:underline rounded-full px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7CE3]"
            >
              <span>View all {projectsData.length} projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {featuredPreview.map((project) => (
              <Link
                key={project.id}
                href="/projects"
                className="group p-5 sm:p-6 rounded-3xl bg-white/90 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] hover:border-[#B89CF8] dark:hover:border-[#7D58C9] shadow-sm motion-safe:hover:-translate-y-0.5 transition-all space-y-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7CE3]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#EFE8FC] dark:bg-[#2C2142] text-[#5C3B88] dark:text-[#D8C7FC]">
                    {project.category}
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#7D58C9] dark:text-[#C4B5FD] transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-[#2E2042] dark:text-[#F5F0FF] group-hover:text-[#5C3B88] dark:group-hover:text-[#C4B5FD] transition-colors">
                  {project.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#F6F2FF] dark:bg-[#281F3D] text-[#4C3570] dark:text-[#D8C7FC] border border-[#E8DFFA] dark:border-[#3A2E54]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border-t border-[#E9E0FA] dark:border-[#2E2442] pt-10">
          {/* Open editorial text column (no enclosing card box) */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center space-x-3.5">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#D8C7FC] dark:border-[#4B3B6B] flex-shrink-0">
                <Image
                  src="/images/profile-anya.jpg"
                  alt="Apeksha profile picture"
                  fill
                  className="object-cover object-center"
                  sizes="48px"
                />
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#2E2042] dark:text-[#F5F0FF]">
                Hey, I&apos;m Apeksha! 👋
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed">
              Currently exploring <span className="font-semibold text-[#2E2042] dark:text-white">Full-Stack Systems, Backend Architecture, and Applied AI/ML</span> — sharing my projects, experiments, practice code, and learning journey along the way.
            </p>

            {/* Motivating note */}
            <blockquote className="border-l-2 border-[#B89CF8] dark:border-[#7D58C9] pl-4 py-1 space-y-1.5">
              <p className="font-display text-lg sm:text-xl font-semibold text-[#2E2042] dark:text-[#F5F0FF] leading-snug">
                &ldquo;Small steps every day build the systems you once thought were out of reach.&rdquo;
              </p>
              <p className="text-xs sm:text-sm text-[#675782] dark:text-[#A99BC8]">
                Keep showing up, stay curious, learn deeply, and keep building. ✨
              </p>
            </blockquote>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center space-x-1.5 text-sm font-semibold text-[#5C3B88] dark:text-[#C4B5FD] hover:underline rounded-full px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7CE3]"
              >
                <span>More about me &amp; contact</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Open floating photo pair (no outer card box) */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end gap-4">
            <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-3xl overflow-hidden border-4 border-white dark:border-[#2C2142] shadow-md -rotate-2">
              <Image
                src="/images/cat-bow.jpg"
                alt="Cute cat with pink bow"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 144px, 176px"
              />
            </div>
            <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-3xl overflow-hidden border-4 border-white dark:border-[#2C2142] shadow-md rotate-2 mt-6">
              <Image
                src="/images/chill-cat.jpg"
                alt="Cat relaxing on sofa with snacks and pizza"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 144px, 176px"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
