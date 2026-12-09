import Link from 'next/link';
import Image from 'next/image';
import { projectsData } from '@/lib/projects';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  GraduationCap,
  Award,
  Code2,
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  CheckCircle2,
  ChevronDown,
  Terminal,
  Sparkles,
} from 'lucide-react';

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
    name: 'FastAPI',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#05998B" />
        <path fill="#fff" d="M12.7 5.5L7.5 13h4.2l-.4 5.5L16.5 11h-4.2l.4-5.5z" />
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
    name: 'Git & GitHub',
    icon: (
      <Github className="w-4 h-4 text-[#2E2042] dark:text-[#F5F0FF]" />
    ),
  },
];

const cornerCards = [
  {
    title: 'Study',
    description: 'Learn, build, solve and get better.',
    image: '/images/study-anya.jpg',
    alt: 'Anya studying intensely at her desk',
    href: '/projects',
    gradient:
      'from-[#F2EEFF] via-[#F9F6FF] to-[#FFFFFF] dark:from-[#231B38] dark:via-[#1E1730] dark:to-[#191326]',
  },
  {
    title: 'Shop',
    description: 'A little retail therapy always helps.',
    image: '/images/shop-anya.jpg',
    alt: 'Anya and Becky trying on sunglasses while shopping',
    href: '/about#off-the-clock',
    gradient:
      'from-[#FFF2F8] via-[#FDF6FB] to-[#FFFFFF] dark:from-[#2D1A2E] dark:via-[#23172B] dark:to-[#191326]',
  },
  {
    title: 'Sleep',
    description: 'Recharge, reset and return stronger.',
    image: '/images/sleep-anya.jpg',
    alt: 'Anya sleeping cozily with Mr. Chimera plushie',
    href: '/blog',
    gradient:
      'from-[#EFEFFF] via-[#F7F5FF] to-[#FFFFFF] dark:from-[#1D1B38] dark:via-[#1B1830] dark:to-[#191326]',
  },
];

export default function HomePage() {
  const featuredProjects = projectsData.filter((p) => p.featured);

  return (
    <div className="space-y-20 relative">
      {/* HERO SECTION (matches reference image) */}
      <section className="relative pt-2 md:pt-4 pb-4">
        {/* Subtle decorative grid on left & dots on right */}
        <div className="pointer-events-none hidden lg:block absolute -left-16 top-4 w-44 h-44 bg-corner-grid opacity-70 rounded-3xl" />
        <div className="pointer-events-none hidden lg:block absolute -right-14 bottom-24 w-28 h-28 bg-corner-dots opacity-65" />

        {/* Sparkle accents */}
        <SparkleIcon className="pointer-events-none hidden sm:block absolute left-[41%] top-8 w-5 h-5 text-[#B89CF8]/70" />
        <SparkleIcon className="pointer-events-none hidden sm:block absolute -left-8 bottom-24 w-5 h-5 text-[#B89CF8]/70" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center space-x-3 text-xs font-semibold tracking-[0.22em] uppercase text-[#7B6B96] dark:text-[#A99BC8]">
              <span>WELCOME TO</span>
              <span className="h-[1px] w-16 bg-[#D5C6F5] dark:bg-[#3B2E54]" />
            </div>

            <div className="space-y-1">
              <h1 className="font-display text-4xl sm:text-5xl xl:text-[54px] font-extrabold tracking-tight text-[#2E2042] dark:text-[#F5F0FF] leading-[1.12]">
                Apeksha&apos;s
                <br />
                Developer{' '}
                <span className="text-[#9B7CE3] dark:text-[#C4B5FD]">Corner</span>{' '}
                <span className="font-normal text-[#2E2042] dark:text-[#F5F0FF]">♡</span>
                <span
                  aria-hidden="true"
                  className="inline-block w-[2.5px] h-[0.88em] bg-[#4C3570] dark:bg-[#C4B5FD] ml-1.5 align-middle animate-blinkCursor rounded-full"
                />
              </h1>
            </div>

            <p className="text-base sm:text-lg text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed max-w-lg font-sans">
              A developer, AI &amp; DS student, maths lover, gamer and a professional overthinker.
            </p>

            {/* Subtle credential badge */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#EFE8FC] dark:bg-[#261D3A] text-[#5C3B88] dark:text-[#D8C7FC] border border-[#E2D4FA] dark:border-[#3A2E54]">
              <Sparkles className="w-3.5 h-3.5 text-[#9B7CE3]" />
              <span>Co-Founder @ Saola AI Labs LLP • BIT Mesra</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/projects"
                className="inline-flex items-center space-x-2.5 px-6 py-3 rounded-full bg-[#5C3B88] hover:bg-[#492D70] dark:bg-[#9B7CE3] dark:hover:bg-[#B89CF8] text-white dark:text-[#14101D] text-sm font-semibold shadow-md shadow-lavender-500/20 hover:-translate-y-0.5 transition-all"
              >
                <Terminal className="w-4 h-4" />
                <span>Explore My Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <Link
                href="/blog"
                className="inline-flex items-center space-x-2.5 px-6 py-3 rounded-full bg-white/90 hover:bg-white dark:bg-[#221A33] dark:hover:bg-[#2C2142] border border-[#3E2B5C]/60 dark:border-[#4B3B6B] text-[#2E2042] dark:text-[#F5F0FF] text-sm font-semibold shadow-sm hover:-translate-y-0.5 transition-all"
              >
                <BookOpen className="w-4 h-4 text-[#5C3B88] dark:text-[#C4B5FD]" />
                <span>Read My Blogs</span>
              </Link>
            </div>
          </div>

          {/* Right Hero Visual (Wavy Blob + Studying Cat + Speech Bubble + Floating Code Card) */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end pt-6 pb-4">
            <div className="relative w-full max-w-[460px]">
              {/* Soft outer pastel blob halo */}
              <div className="absolute -inset-3 hero-blob-shape bg-gradient-to-tr from-[#EBDDFD] via-[#FBE9F4] to-[#E6DAFC] dark:from-[#2D2047] dark:via-[#36203F] dark:to-[#241B38] opacity-90 blur-[2px]" />

              {/* Main organic blob image container */}
              <div className="relative aspect-[16/11] w-full hero-blob-shape overflow-hidden border-[5px] border-white dark:border-[#2C2142] shadow-xl shadow-lavender-500/15 bg-[#EADDFC]">
                <Image
                  src="/images/hero-cat.jpg"
                  alt="Cute cat wearing glasses studying hard at a desk"
                  fill
                  priority
                  className="object-cover object-center scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 460px"
                />
              </div>

              {/* Floating Speech Bubble: "let's lock in !! ♡" */}
              <div className="absolute -top-6 left-4 sm:left-8 z-20 animate-floatSlow">
                <div className="relative bg-white dark:bg-[#231B36] text-[#2E2042] dark:text-[#F5F0FF] border-2 border-[#2E2042] dark:border-[#C4B5FD] rounded-[28px] px-5 py-2.5 shadow-md text-center">
                  <p className="font-display font-bold text-sm leading-tight">
                    let&apos;s
                    <br />
                    lock in !! <span className="text-[#7D58C9] dark:text-[#C4B5FD]">♡</span>
                  </p>
                  {/* Bubble tail */}
                  <span className="absolute -bottom-2 right-7 w-4 h-4 bg-white dark:bg-[#231B36] border-r-2 border-b-2 border-[#2E2042] dark:border-[#C4B5FD] rotate-45" />
                </div>
              </div>

              {/* Cute hand-drawn emphasis lines near cat ear */}
              <svg
                viewBox="0 0 40 32"
                className="absolute top-2 right-28 w-8 h-7 text-[#2E2042] dark:text-[#E9DFFE] z-10 pointer-events-none"
                fill="none"
                aria-hidden="true"
              >
                <path d="M8 26L4 12M18 22L18 6M28 24L35 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>

              {/* Floating Dark Terminal Card */}
              <div className="absolute -top-3 -right-2 sm:-right-4 z-20 -rotate-3 bg-[#2B223B] dark:bg-[#1A1328] text-[#EDE4FD] rounded-2xl px-4 py-3.5 shadow-xl border border-[#473863] font-mono text-xs sm:text-[13px] min-w-[148px]">
                <div className="flex items-center space-x-1.5 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#F48FB1]" />
                  <span className="w-2 h-2 rounded-full bg-[#FCD34D]" />
                  <span className="w-2 h-2 rounded-full bg-[#86EFAC]" />
                </div>
                <div className="space-y-1 leading-snug">
                  <div className="text-[#C4B5FD]/80">&gt; study()</div>
                  <div className="text-[#C4B5FD]/80">&gt; code()</div>
                  <div className="text-[#C4B5FD]/80">&gt; build()</div>
                  <div className="flex items-center space-x-1">
                    <span className="text-[#C4B5FD]/80">&gt;</span>
                    <span className="bg-[#9B7CE3]/45 text-white px-1.5 py-0.5 rounded font-medium">
                      repeat()
                    </span>
                  </div>
                </div>
                {/* Cursor pointer icon */}
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 absolute -bottom-2.5 -right-2 drop-shadow"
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
          <span className="font-mono text-[#9B7CE3] dark:text-[#C4B5FD]">{'//'}</span>
          <span>My Tech Stack</span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {techStack.map((tech) => (
            <div
              key={tech.name}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/95 dark:bg-[#1E172E] border border-[#E8DFFA] dark:border-[#34284D] shadow-sm text-xs sm:text-sm font-semibold text-[#2E2042] dark:text-[#F5F0FF] hover:border-[#B89CF8] hover:-translate-y-0.5 transition-all"
            >
              {tech.icon}
              <span>{tech.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3 LIFESTYLE / CORNER CARDS: Study ♡ | Shop ♡ | Sleep ♡ */}
      <section className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {cornerCards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className={`group relative flex items-center gap-4 p-4 rounded-3xl bg-gradient-to-br ${card.gradient} border border-[#E9E0FA] dark:border-[#32264A] shadow-sm hover:shadow-lg hover:shadow-lavender-500/10 hover:-translate-y-1 transition-all duration-300`}
            >
              {/* Left Thumbnail */}
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0 rounded-2xl overflow-hidden border-2 border-white dark:border-[#362A4F] shadow-sm">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  sizes="112px"
                />
              </div>

              {/* Right Text + Arrow */}
              <div className="flex-1 min-w-0 pr-2 space-y-1.5">
                <h2 className="font-display text-xl font-bold text-[#2E2042] dark:text-[#F5F0FF] flex items-center gap-1.5">
                  <span>{card.title}</span>
                  <span className="text-[#7D58C9] dark:text-[#C4B5FD] font-normal text-lg">♡</span>
                </h2>
                <p className="text-xs sm:text-[13px] text-[#5F5472] dark:text-[#BEB2D8] leading-snug">
                  {card.description}
                </p>
                <div className="pt-1 flex justify-end">
                  <span className="w-8 h-8 rounded-full border border-[#D8C7FC] dark:border-[#4B3B6B] bg-white/80 dark:bg-[#2A2040] flex items-center justify-center text-[#5C3B88] dark:text-[#D8C7FC] group-hover:bg-[#5C3B88] group-hover:text-white dark:group-hover:bg-[#9B7CE3] dark:group-hover:text-[#14101D] transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Centered scroll-down indicator */}
        <div className="flex justify-center pt-1">
          <a
            href="#portfolio-highlights"
            aria-label="Scroll to portfolio sections"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#5C3B88] dark:text-[#C4B5FD] hover:bg-[#EDE4FD] dark:hover:bg-[#261D3A] transition-colors"
          >
            <ChevronDown className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* BELOW THE FOLD: PORTFOLIO DETAILS IN MATCHING LAVENDER CORNER STYLE */}
      <div id="portfolio-highlights" className="space-y-16 pt-4 scroll-mt-24">
        {/* About Overview + Mascot Cards */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-white/90 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] shadow-sm space-y-4">
            <div className="flex items-center space-x-2.5">
              <span className="w-8 h-8 rounded-full bg-[#EDE4FD] dark:bg-[#2D2245] flex items-center justify-center text-[#5C3B88] dark:text-[#C4B5FD]">
                <Sparkles className="w-4 h-4" />
              </span>
              <h2 className="font-display text-2xl font-bold text-[#2E2042] dark:text-[#F5F0FF]">
                About Me ♡
              </h2>
            </div>

            <div className="space-y-3 text-sm sm:text-base text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed">
              <p>
                Hi, I&apos;m <strong className="text-[#2E2042] dark:text-white">Apeksha Dave</strong> — a second-year B.Sc. AI &amp; Data Science student at <strong className="text-[#2E2042] dark:text-white">BIT Mesra, Jaipur</strong>, and Co-Founder of <strong className="text-[#2E2042] dark:text-white">Saola AI Labs LLP</strong>, a cybersecurity-focused startup.
              </p>
              <p>
                I love taking ideas from a blank repo to real products people can use — from building full-stack RAG &amp; cybersecurity intelligence platforms end-to-end to leading hackathon teams and working through a 40-agent security roadmap.
              </p>
              <p className="px-4 py-3 rounded-2xl bg-[#F4EEFF] dark:bg-[#261D3A] border border-[#E2D4FA] dark:border-[#3A2E54] text-[#4B2E73] dark:text-[#D8C7FC] text-xs sm:text-sm font-medium">
                Currently open to AI &amp; full-stack engineering internships where I can ship high-impact systems!
              </p>
            </div>

            <div className="pt-1">
              <Link
                href="/about"
                className="inline-flex items-center space-x-1.5 text-sm font-semibold text-[#5C3B88] dark:text-[#C4B5FD] hover:underline"
              >
                <span>Read more about my background &amp; vibes</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Cute Side Mood Card using uploaded photos */}
          <div className="lg:col-span-4 p-5 rounded-3xl bg-gradient-to-br from-[#F4EEFF] via-[#FFF4FA] to-[#FFFFFF] dark:from-[#261D3A] dark:via-[#291B36] dark:to-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] shadow-sm flex flex-col justify-between gap-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="relative aspect-square rounded-2xl overflow-hidden border-2 border-white dark:border-[#362A4F] shadow-sm">
                <Image
                  src="/images/cat-bow.jpg"
                  alt="Cute cat with pink bow"
                  fill
                  className="object-cover"
                  sizes="160px"
                />
              </div>
              <div className="relative aspect-square rounded-2xl overflow-hidden border-2 border-white dark:border-[#362A4F] shadow-sm">
                <Image
                  src="/images/chill-cat.jpg"
                  alt="Cat relaxing on sofa with snacks and pizza"
                  fill
                  className="object-cover"
                  sizes="160px"
                />
              </div>
            </div>
            <div className="space-y-1">
              <p className="font-display font-bold text-base text-[#2E2042] dark:text-[#F5F0FF]">
                Currently: Locked in &amp; caffeinated ☕
              </p>
              <p className="text-xs text-[#695B82] dark:text-[#B6ABD0]">
                Building AI security agents by day, solving maths &amp; gaming with snacks by night.
              </p>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="space-y-6">
          <div className="flex items-center space-x-2.5">
            <span className="w-8 h-8 rounded-full bg-[#EDE4FD] dark:bg-[#2D2245] flex items-center justify-center text-[#5C3B88] dark:text-[#C4B5FD]">
              <Briefcase className="w-4 h-4" />
            </span>
            <h2 className="font-display text-2xl font-bold text-[#2E2042] dark:text-[#F5F0FF]">
              Experience
            </h2>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-white/90 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] space-y-4 shadow-sm">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EFE8FA] dark:border-[#2E2442] pb-4">
              <div>
                <h3 className="font-display font-bold text-xl text-[#2E2042] dark:text-[#F5F0FF]">
                  Co-Founder &amp; Lead Software Engineer
                </h3>
                <p className="text-sm font-semibold text-[#7D58C9] dark:text-[#C4B5FD]">
                  Saola AI Labs LLP
                </p>
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F4EEFF] dark:bg-[#2A2040] text-[#5C3B88] dark:text-[#D8C7FC]">
                Cybersecurity &amp; IT Auditing · 2026 – Present
              </span>
            </div>

            <ul className="text-sm text-[#5A4E6E] dark:text-[#C5BADB] space-y-2.5">
              <li className="flex items-start space-x-2.5">
                <span className="text-[#9B7CE3] font-bold mt-0.5">✦</span>
                <span>Co-founded a cybersecurity-focused AI startup; co-own the engineering roadmap, product strategy, and business development.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="text-[#9B7CE3] font-bold mt-0.5">✦</span>
                <span>Primary engineer for HackDecoded — an AI cybersecurity intelligence platform translating CVE vulnerabilities and threat intel into plain language.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="text-[#9B7CE3] font-bold mt-0.5">✦</span>
                <span>Designed and shipped the public-facing website and product UI/UX end-to-end, including a Product Hunt launch.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Featured Projects Grid */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-center space-x-2.5">
              <span className="w-8 h-8 rounded-full bg-[#EDE4FD] dark:bg-[#2D2245] flex items-center justify-center text-[#5C3B88] dark:text-[#C4B5FD]">
                <Code2 className="w-4 h-4" />
              </span>
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#2E2042] dark:text-[#F5F0FF]">
                  Projects &amp; Systems
                </h2>
              </div>
            </div>
            <Link
              href="/projects"
              className="group inline-flex items-center space-x-1.5 text-sm font-semibold text-[#5C3B88] dark:text-[#C4B5FD] hover:underline"
            >
              <span>View all projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="group p-6 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] hover:border-[#B89CF8] dark:hover:border-[#7D58C9] hover:-translate-y-0.5 transition-all shadow-sm flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#EFE8FC] text-[#5C3B88] dark:bg-[#2C2142] dark:text-[#D8C7FC]">
                      {project.category}
                    </span>
                    {project.subtitle && (
                      <span className="text-xs font-medium text-[#7B6B96] dark:text-[#A99BC8] italic">
                        {project.subtitle}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-bold text-[#2E2042] dark:text-[#F5F0FF] group-hover:text-[#7D58C9] dark:group-hover:text-[#C4B5FD] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed mt-2">
                      {project.description}
                    </p>
                  </div>

                  {project.highlights && project.highlights.length > 0 && (
                    <ul className="space-y-1.5 pt-1">
                      {project.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="text-xs text-[#695B82] dark:text-[#B6ABD0] flex items-start space-x-2"
                        >
                          <span className="text-[#9B7CE3] font-bold mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="space-y-4 pt-4 border-t border-[#EFE8FA] dark:border-[#2E2442] mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#F6F2FF] dark:bg-[#281F3D] text-[#4C3570] dark:text-[#D8C7FC] font-medium border border-[#E8DFFA] dark:border-[#3A2E54]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center space-x-4">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#4C3570] dark:text-[#D8C7FC] hover:text-[#7D58C9] transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>View on GitHub</span>
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center space-x-1 text-xs font-semibold text-[#7D58C9] dark:text-[#C4B5FD] hover:underline ml-auto"
                      >
                        <span>Visit Live App</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="space-y-4">
            <div className="flex items-center space-x-2.5">
              <span className="w-8 h-8 rounded-full bg-[#EDE4FD] dark:bg-[#2D2245] flex items-center justify-center text-[#5C3B88] dark:text-[#C4B5FD]">
                <GraduationCap className="w-4 h-4" />
              </span>
              <h2 className="font-display text-2xl font-bold text-[#2E2042] dark:text-[#F5F0FF]">
                Education
              </h2>
            </div>

            <div className="space-y-4">
              <div className="p-5 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] space-y-2 shadow-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display font-bold text-base text-[#2E2042] dark:text-[#F5F0FF]">
                    B.Sc. Artificial Intelligence &amp; Data Science
                  </h3>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#EFE8FC] dark:bg-[#2A2040] text-[#5C3B88] dark:text-[#D8C7FC]">
                    Aug 2023 – Present
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#7D58C9] dark:text-[#C4B5FD]">
                  BIT Mesra, Jaipur Campus
                </p>
                <p className="text-xs text-[#695B82] dark:text-[#B6ABD0]">
                  Sem 1 SGPA: 8.6 · Sem 2 SGPA: 7.92
                </p>
              </div>

              <div className="p-5 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] space-y-2 shadow-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display font-bold text-base text-[#2E2042] dark:text-[#F5F0FF]">
                    AI/ML Industry Programme
                  </h3>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FFF0F6] dark:bg-[#352038] text-[#9D3B72] dark:text-[#F5A8D0]">
                    Jan 2026 – Present
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#7D58C9] dark:text-[#C4B5FD]">
                  IIT Roorkee
                </p>
                <p className="text-xs text-[#695B82] dark:text-[#B6ABD0]">
                  6-month industry-aligned programme covering advanced ML, deep learning architectures, and production deployment pipelines
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center space-x-2.5">
              <span className="w-8 h-8 rounded-full bg-[#EDE4FD] dark:bg-[#2D2245] flex items-center justify-center text-[#5C3B88] dark:text-[#C4B5FD]">
                <Award className="w-4 h-4" />
              </span>
              <h2 className="font-display text-2xl font-bold text-[#2E2042] dark:text-[#F5F0FF]">
                Achievements
              </h2>
            </div>

            <div className="p-6 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] shadow-sm space-y-4">
              <ul className="text-xs sm:text-sm text-[#5A4E6E] dark:text-[#C5BADB] space-y-3">
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7D58C9] dark:text-[#C4B5FD] flex-shrink-0 mt-0.5" />
                  <span><strong className="text-[#2E2042] dark:text-white">228+ GitHub contributions</strong> to date across personal and startup codebases.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7D58C9] dark:text-[#C4B5FD] flex-shrink-0 mt-0.5" />
                  <span>Shipped <strong className="text-[#2E2042] dark:text-white">HackDecoded</strong> as a live public product with a Product Hunt launch.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7D58C9] dark:text-[#C4B5FD] flex-shrink-0 mt-0.5" />
                  <span>Building <strong className="text-[#2E2042] dark:text-white">Agent 8</strong>, the first of a planned 40-agent AI cybersecurity roadmap.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7D58C9] dark:text-[#C4B5FD] flex-shrink-0 mt-0.5" />
                  <span>Led a hackathon team (<strong className="text-[#2E2042] dark:text-white">GDG × Hack2Skill</strong>) to a live demo.</span>
                </li>
              </ul>

              <div className="flex items-center gap-3 pt-2 border-t border-[#EFE8FA] dark:border-[#2E2442]">
                <div className="relative w-12 h-12 rounded-2xl overflow-hidden border border-[#E2D4FA] dark:border-[#3A2E54] flex-shrink-0">
                  <Image
                    src="/images/anya-glasses.jpg"
                    alt="Locked in mascot"
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <p className="text-xs text-[#695B82] dark:text-[#B6ABD0]">
                  Always learning, shipping, and debugging one more feature. ♡
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Contact CTA Section */}
        <section className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#EFE8FC] via-[#FAF3FF] to-[#FFF2F8] dark:from-[#261D3A] dark:via-[#231936] dark:to-[#291B33] border border-[#E2D4FA] dark:border-[#3A2E54] space-y-5 shadow-sm">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#7D58C9] dark:text-[#C4B5FD]">
              Get In Touch
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2E2042] dark:text-[#F5F0FF]">
              Let&apos;s Build Something Impactful Together ♡
            </h2>
            <p className="text-sm sm:text-base text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed">
              I&apos;m currently open to internships and collaborations in AI, full-stack engineering, and cybersecurity.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="mailto:Apekshadave22@gmail.com"
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-[#5C3B88] hover:bg-[#492D70] dark:bg-[#9B7CE3] dark:hover:bg-[#B89CF8] text-white dark:text-[#14101D] text-xs sm:text-sm font-semibold transition-all shadow-sm"
            >
              <Mail className="w-4 h-4" />
              <span>Apekshadave22@gmail.com</span>
            </a>
            <a
              href="https://github.com/ApekshaDave"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-white/80 dark:bg-[#1D172B] border border-[#D8C7FC] dark:border-[#3E3059] text-[#2E2042] dark:text-[#F5F0FF] hover:border-[#7D58C9] text-xs sm:text-sm font-semibold transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/apeksha-dave-39a339240"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-white/80 dark:bg-[#1D172B] border border-[#D8C7FC] dark:border-[#3E3059] text-[#2E2042] dark:text-[#F5F0FF] hover:border-[#7D58C9] text-xs sm:text-sm font-semibold transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
