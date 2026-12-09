import Image from 'next/image';
import {
  Code2,
  Mail,
  Github,
  Linkedin,
  Sparkles,
  Layers,
  Terminal,
  Heart,
  Sprout,
  Server,
  Database,
} from 'lucide-react';

export const metadata = {
  title: 'Contact & About — Apeksha Dave',
  description:
    "Hey, I'm Apeksha! 2nd-year Bachelor's student in Artificial Intelligence & Data Science exploring Backend Development, AI/ML, and Software Engineering.",
};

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
    <div className="space-y-16 max-w-4xl mx-auto">
      {/* Hero & Profile Header */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 p-6 sm:p-8 rounded-3xl bg-white/90 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] shadow-sm">
          <div className="relative w-44 h-44 sm:w-52 sm:h-52 flex-shrink-0">
            <div className="relative w-full h-full rounded-3xl overflow-hidden border-4 border-[#EFE8FC] dark:border-[#3A2E54] shadow-md">
              <Image
                src="/images/profile-anya.jpg"
                alt="Apeksha Dave Profile Picture"
                fill
                priority
                className="object-cover object-center"
                sizes="208px"
              />
            </div>
          </div>

          <div className="space-y-4 text-center md:text-left">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full text-xs font-medium bg-[#EFE8FC] dark:bg-[#2A2040] text-[#5C3B88] dark:text-[#D8C7FC] border border-[#E2D4FA] dark:border-[#3A2E54]">
              <Sparkles className="w-3.5 h-3.5 text-[#9B7CE3]" />
              <span>2nd-Year AI &amp; Data Science Student</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#2E2042] dark:text-[#F5F0FF]">
              Hey, I&apos;m Apeksha! 👋
            </h1>

            <p className="text-[#5A4E6E] dark:text-[#C5BADB] text-base leading-relaxed">
              I&apos;m a 2nd-year Bachelor&apos;s student in Artificial Intelligence &amp; Data Science, interested in building things, exploring technology, and understanding how things work behind the scenes.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1">
              <a
                href="https://github.com/ApekshaDave"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-semibold px-4 py-2.5 rounded-full bg-[#5C3B88] hover:bg-[#492D70] text-white dark:bg-[#9B7CE3] dark:text-[#14101D] transition-all shadow-sm"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href="mailto:Apekshadave22@gmail.com"
                className="inline-flex items-center space-x-2 text-xs font-semibold px-4 py-2.5 rounded-full bg-[#F8F5FF] dark:bg-[#261D3A] border border-[#D8C7FC] dark:border-[#3E3059] text-[#2E2042] dark:text-[#F5F0FF] hover:border-[#7D58C9] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Get in Touch</span>
              </a>
              <a
                href="https://www.linkedin.com/in/apeksha-dave-39a339240"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-semibold px-4 py-2.5 rounded-full bg-[#F8F5FF] dark:bg-[#261D3A] border border-[#D8C7FC] dark:border-[#3E3059] text-[#2E2042] dark:text-[#F5F0FF] hover:border-[#7D58C9] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Narrative Bio strictly matching README */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white/80 dark:bg-[#1D172B]/90 border border-[#E9E0FA] dark:border-[#32264A] text-[#5A4E6E] dark:text-[#C5BADB] text-base leading-relaxed space-y-4">
          <div className="flex items-start gap-2.5 p-4 rounded-2xl bg-[#F4EEFF] dark:bg-[#261D3A] border border-[#E2D4FA] dark:border-[#3A2E54] text-[#5C3B88] dark:text-[#D8C7FC] font-medium text-sm">
            <Sprout className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#7D58C9] dark:text-[#C4B5FD]" />
            <span>Currently exploring Backend Development, AI/ML, and Software Engineering.</span>
          </div>
          <p>
            This space is where I share my projects, experiments, practice code, and everything I build along my learning journey.
          </p>
          <p className="font-semibold text-[#7D58C9] dark:text-[#C4B5FD]">
            Always curious, always learning, always building. ✨
          </p>
        </div>
      </section>

      {/* Off the Clock Gallery (Study, Shop, Sleep, Chill) */}
      <section id="off-the-clock" className="space-y-6 scroll-mt-24">
        <div className="flex items-center space-x-2.5">
          <span className="w-8 h-8 rounded-full bg-[#EDE4FD] dark:bg-[#2D2245] flex items-center justify-center text-[#5C3B88] dark:text-[#C4B5FD]">
            <Heart className="w-4 h-4" />
          </span>
          <h2 className="font-display text-2xl font-bold text-[#2E2042] dark:text-[#F5F0FF]">
            Corner Moods ♡
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {offClockGallery.map((item) => (
            <div
              key={item.title}
              className="group p-3.5 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] shadow-sm hover:-translate-y-1 transition-all"
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden mb-3 border border-[#EFE8FA] dark:border-[#362A4F]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 220px"
                />
              </div>
              <h3 className="font-display font-bold text-sm text-[#2E2042] dark:text-[#F5F0FF]">
                {item.title}
              </h3>
              <p className="text-xs text-[#695B82] dark:text-[#B6ABD0] mt-1 leading-snug">
                {item.caption}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack Matrix strictly matching README */}
      <section className="space-y-6">
        <div className="flex items-center space-x-2.5">
          <span className="w-8 h-8 rounded-full bg-[#EDE4FD] dark:bg-[#2D2245] flex items-center justify-center text-[#5C3B88] dark:text-[#C4B5FD]">
            <Code2 className="w-4 h-4" />
          </span>
          <h2 className="font-display text-2xl font-bold text-[#2E2042] dark:text-[#F5F0FF]">
            Tech Stack
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] space-y-2">
            <div className="flex items-center space-x-2 text-[#2E2042] dark:text-[#F5F0FF]">
              <Terminal className="w-4 h-4 text-[#7D58C9] dark:text-[#C4B5FD]" />
              <h3 className="font-display font-bold text-base">Languages</h3>
            </div>
            <p className="text-xs text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed">
              C, Python, TypeScript
            </p>
          </div>

          <div className="p-5 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] space-y-2">
            <div className="flex items-center space-x-2 text-[#2E2042] dark:text-[#F5F0FF]">
              <Layers className="w-4 h-4 text-[#7D58C9] dark:text-[#C4B5FD]" />
              <h3 className="font-display font-bold text-base">Frontend</h3>
            </div>
            <p className="text-xs text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed">
              React, Tailwind CSS
            </p>
          </div>

          <div className="p-5 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] space-y-2">
            <div className="flex items-center space-x-2 text-[#2E2042] dark:text-[#F5F0FF]">
              <Server className="w-4 h-4 text-[#7D58C9] dark:text-[#C4B5FD]" />
              <h3 className="font-display font-bold text-base">Backend</h3>
            </div>
            <p className="text-xs text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed">
              FastAPI, Next.js, Node.js
            </p>
          </div>

          <div className="p-5 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] space-y-2">
            <div className="flex items-center space-x-2 text-[#2E2042] dark:text-[#F5F0FF]">
              <Database className="w-4 h-4 text-[#7D58C9] dark:text-[#C4B5FD]" />
              <h3 className="font-display font-bold text-base">Database</h3>
            </div>
            <p className="text-xs text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed">
              PostgreSQL
            </p>
          </div>

          <div className="p-5 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] space-y-2 sm:col-span-2">
            <div className="flex items-center space-x-2 text-[#2E2042] dark:text-[#F5F0FF]">
              <Sparkles className="w-4 h-4 text-[#7D58C9] dark:text-[#C4B5FD]" />
              <h3 className="font-display font-bold text-base">Interests</h3>
            </div>
            <p className="text-xs text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed">
              Artificial Intelligence &amp; Machine Learning
            </p>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#EFE8FC] via-[#FAF3FF] to-[#FFF2F8] dark:from-[#261D3A] dark:via-[#231936] dark:to-[#291B33] border border-[#E2D4FA] dark:border-[#3A2E54] space-y-5 shadow-sm">
        <div className="space-y-2 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#7D58C9] dark:text-[#C4B5FD]">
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
  );
}
