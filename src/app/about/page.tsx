import Image from 'next/image';
import Link from 'next/link';
import {
  Code2,
  Mail,
  Github,
  Linkedin,
  Sparkles,
  Layers,
  Terminal,
  Heart,
  Server,
  Database,
  GraduationCap,
  FolderGit2,
  ArrowRight,
} from 'lucide-react';

export const metadata = {
  title: 'Contact & About — Apeksha Dave',
  description:
    "Hey, I'm Apeksha! 2nd-year Bachelor's student in Artificial Intelligence & Data Science exploring Backend Development, AI/ML, and Full-Stack Software Engineering.",
};

const skillGroups = [
  {
    title: 'Languages',
    icon: Terminal,
    items: ['C', 'Python', 'TypeScript'],
  },
  {
    title: 'Frontend',
    icon: Layers,
    items: ['React', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    icon: Server,
    items: ['FastAPI', 'Next.js', 'Node.js'],
  },
  {
    title: 'Database',
    icon: Database,
    items: ['PostgreSQL'],
  },
  {
    title: 'AI/ML & Engineering Focus',
    icon: Sparkles,
    items: ['Artificial Intelligence', 'Machine Learning', 'RAG Architectures', 'Backend Systems'],
    fullWidth: true,
  },
];

const offClockGallery = [
  {
    title: 'Lock-in Study Mode ♡',
    caption: 'AI/ML, Software Engineering & understanding how systems work.',
    image: '/images/study-anya.jpg',
    alt: 'Anya cramming intensely in a notebook',
  },
  {
    title: 'Retail Therapy ♡',
    caption: 'Taking a break for cute sunglasses & shopping.',
    image: '/images/shop-anya.jpg',
    alt: 'Anya and Becky trying on sunglasses while shopping',
  },
  {
    title: 'Cozy Recharge ♡',
    caption: 'Recharge, reset and return stronger.',
    image: '/images/sleep-anya.jpg',
    alt: 'Anya fast asleep hugging Mr. Chimera',
  },
  {
    title: 'Late-Night Builds ♡',
    caption: 'Pizza, chips, iced coffee & shipping code.',
    image: '/images/chill-cat.jpg',
    alt: 'Cat relaxing on sofa with phone, chips, pizza and iced drink',
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-12 sm:space-y-14 max-w-4xl mx-auto">
      {/* Hero & Profile Header */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-7 sm:gap-8 p-6 sm:p-8 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] shadow-sm">
          <div className="relative w-40 h-40 sm:w-52 sm:h-52 flex-shrink-0">
            <div className="relative w-full h-full rounded-3xl overflow-hidden border-4 border-[#EFE8FC] dark:border-[#3A2E54] shadow-md">
              <Image
                src="/images/profile-anya.jpg"
                alt="Apeksha Dave Profile Picture"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 640px) 176px, 208px"
              />
            </div>
          </div>

          <div className="space-y-4 text-center md:text-left">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full text-xs font-medium bg-[#EFE8FC] dark:bg-[#2A2040] text-[#5C3B88] dark:text-[#D8C7FC] border border-[#E2D4FA] dark:border-[#3A2E54]">
              <Sparkles className="w-3.5 h-3.5 text-[#7D58C9] dark:text-[#9B7CE3]" aria-hidden="true" />
              <span>AI/ML • Full-Stack • Software Developer</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#2E2042] dark:text-[#F5F0FF]">
              Hey, I&apos;m Apeksha! 👋
            </h1>

            <p className="text-[#5A4E6E] dark:text-[#C5BADB] text-base leading-relaxed">
              I&apos;m a 2nd-year Bachelor&apos;s student in Artificial Intelligence &amp; Data Science, focused on building practical AI/ML applications, resilient backend APIs, and clean full-stack web experiences.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-1">
              <a
                href="https://github.com/ApekshaDave"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-semibold px-4 py-2.5 rounded-full bg-[#5C3B88] hover:bg-[#492D70] text-white dark:bg-[#9B7CE3] dark:hover:bg-[#B89CF8] dark:text-[#14101D] transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7CE3]"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href="mailto:Apekshadave22@gmail.com"
                className="inline-flex items-center space-x-2 text-xs font-semibold px-4 py-2.5 rounded-full bg-[#F8F5FF] dark:bg-[#261D3A] border border-[#D8C7FC] dark:border-[#3E3059] text-[#2E2042] dark:text-[#F5F0FF] hover:border-[#7D58C9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7CE3]"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Get in Touch</span>
              </a>
              <a
                href="https://www.linkedin.com/in/apeksha-dave-39a339240/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-semibold px-4 py-2.5 rounded-full bg-[#F8F5FF] dark:bg-[#261D3A] border border-[#D8C7FC] dark:border-[#3E3059] text-[#2E2042] dark:text-[#F5F0FF] hover:border-[#7D58C9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7CE3]"
              >
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Experience Snapshot */}
      <section aria-labelledby="education-experience-heading" className="space-y-5">
        <div className="flex items-center space-x-2.5">
          <span className="w-8 h-8 rounded-full bg-[#EDE4FD] dark:bg-[#2D2245] flex items-center justify-center text-[#5C3B88] dark:text-[#C4B5FD]">
            <GraduationCap className="w-4 h-4" aria-hidden="true" />
          </span>
          <h2 id="education-experience-heading" className="font-display text-2xl font-bold text-[#2E2042] dark:text-[#F5F0FF]">
            Education &amp; Hands-On Focus
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-6 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] shadow-sm space-y-2.5">
            <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#EFE8FC] dark:bg-[#2C2142] text-[#5C3B88] dark:text-[#D8C7FC]">
              Education
            </span>
            <h3 className="font-display font-bold text-lg text-[#2E2042] dark:text-[#F5F0FF]">
              Bachelor&apos;s in Artificial Intelligence &amp; Data Science
            </h3>
            <p className="text-xs sm:text-sm text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed">
              2nd-year undergraduate studying core AI/ML foundations, algorithms, data engineering, and software design — translating coursework directly into end-to-end builds.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] shadow-sm space-y-2.5 flex flex-col justify-between">
            <div className="space-y-2.5">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#EFE8FC] dark:bg-[#2C2142] text-[#5C3B88] dark:text-[#D8C7FC]">
                Building &amp; Hackathons
              </span>
              <h3 className="font-display font-bold text-lg text-[#2E2042] dark:text-[#F5F0FF]">
                Full-Stack Products &amp; Applied AI
              </h3>
              <p className="text-xs sm:text-sm text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed">
                Built medical RAG pipelines, AI cybersecurity tools, and led a cross-functional team for the GDG × Hack2Skill Real-Time Local AQI Monitoring Dashboard.
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/projects"
                className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#5C3B88] dark:text-[#C4B5FD] hover:underline rounded-full px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7CE3]"
              >
                <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>See featured projects</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Matrix */}
      <section aria-labelledby="tech-stack-heading" className="space-y-5">
        <div className="flex items-center space-x-2.5">
          <span className="w-8 h-8 rounded-full bg-[#EDE4FD] dark:bg-[#2D2245] flex items-center justify-center text-[#5C3B88] dark:text-[#C4B5FD]">
            <Code2 className="w-4 h-4" aria-hidden="true" />
          </span>
          <h2 id="tech-stack-heading" className="font-display text-2xl font-bold text-[#2E2042] dark:text-[#F5F0FF]">
            Technical Skills
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {skillGroups.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.title}
                className={`p-5 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] shadow-sm space-y-3 ${
                  group.fullWidth ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex items-center space-x-2 text-[#2E2042] dark:text-[#F5F0FF]">
                  <Icon className="w-4 h-4 text-[#7D58C9] dark:text-[#C4B5FD]" aria-hidden="true" />
                  <h3 className="font-display font-bold text-base">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs font-mono px-3 py-1 rounded-full bg-[#F6F2FF] dark:bg-[#281F3D] text-[#4C3570] dark:text-[#D8C7FC] border border-[#E8DFFA] dark:border-[#3A2E54] font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Off the Clock Gallery (Study, Shop, Sleep, Chill) */}
      <section id="off-the-clock" className="space-y-5 scroll-mt-24">
        <div className="flex items-center space-x-2.5">
          <span className="w-8 h-8 rounded-full bg-[#EDE4FD] dark:bg-[#2D2245] flex items-center justify-center text-[#5C3B88] dark:text-[#C4B5FD]">
            <Heart className="w-4 h-4" aria-hidden="true" />
          </span>
          <h2 className="font-display text-2xl font-bold text-[#2E2042] dark:text-[#F5F0FF]">
            Corner Moods ♡
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {offClockGallery.map((item) => (
            <div
              key={item.title}
              className="group p-3.5 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] shadow-sm motion-safe:hover:-translate-y-1 transition-all"
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden mb-3 border border-[#EFE8FA] dark:border-[#362A4F]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) calc(100vw - 70px), (max-width: 1024px) 50vw, 220px"
                />
              </div>
              <h3 className="font-display font-bold text-sm text-[#2E2042] dark:text-[#F5F0FF]">
                {item.title}
              </h3>
              <p className="text-xs text-[#675782] dark:text-[#B6ABD0] mt-1 leading-snug">
                {item.caption}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#EFE8FC] via-[#FAF3FF] to-[#FFF2F8] dark:from-[#261D3A] dark:via-[#231936] dark:to-[#291B33] border border-[#E2D4FA] dark:border-[#3A2E54] space-y-5 shadow-sm">
        <div className="space-y-2 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#5C3B88] dark:text-[#C4B5FD]">
            Contact
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#2E2042] dark:text-[#F5F0FF]">
            Let&apos;s Connect ♡
          </h2>
          <p className="text-sm sm:text-base text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed">
            Interested in Software Engineering, Backend Development, or AI/ML? Reach out or check out my engineering journey log on GitHub!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href="mailto:Apekshadave22@gmail.com"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-[#5C3B88] hover:bg-[#492D70] dark:bg-[#9B7CE3] dark:hover:bg-[#B89CF8] text-white dark:text-[#14101D] text-xs sm:text-sm font-semibold transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7CE3]"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Apekshadave22@gmail.com</span>
          </a>
          <a
            href="https://github.com/ApekshaDave"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-white/85 dark:bg-[#1D172B] border border-[#D8C7FC] dark:border-[#3E3059] text-[#2E2042] dark:text-[#F5F0FF] hover:border-[#7D58C9] text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7CE3]"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/apeksha-dave-39a339240/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-white/85 dark:bg-[#1D172B] border border-[#D8C7FC] dark:border-[#3E3059] text-[#2E2042] dark:text-[#F5F0FF] hover:border-[#7D58C9] text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7CE3]"
          >
            <Linkedin className="w-4 h-4" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
        </div>
      </section>
    </div>
  );
}
