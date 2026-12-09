import Image from 'next/image';
import {
  GraduationCap,
  Code2,
  Mail,
  Github,
  Linkedin,
  Sparkles,
  Award,
  CheckCircle2,
  Shield,
  Layers,
  Terminal,
  Heart,
} from 'lucide-react';

export const metadata = {
  title: 'About — Apeksha Dave',
  description:
    'Background, skills, education, and off-the-clock vibes of Apeksha Dave — Developer and AI & Data Science student.',
};

const offClockGallery = [
  {
    title: 'Lock-in Study Mode ♡',
    caption: 'Maths, DSA, AI/ML & late-night problem solving.',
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
    caption: 'Sleeping 10 hours to debug faster tomorrow.',
    image: '/images/sleep-anya.jpg',
    alt: 'Anya fast asleep hugging Mr. Chimera',
  },
  {
    title: 'Gaming & Snacks ♡',
    caption: 'Pizza, chips, iced coffee & zero-stress lounging.',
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
              <span>Builder · Developer · AI &amp; DS Student</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#2E2042] dark:text-[#F5F0FF]">
              Apeksha Dave <span className="text-[#9B7CE3] font-normal">♡</span>
            </h1>

            <p className="text-[#5A4E6E] dark:text-[#C5BADB] text-base leading-relaxed">
              A developer, AI &amp; DS student, maths lover, gamer, and a professional overthinker who loves shipping production-grade AI and cybersecurity systems.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1">
              <a
                href="mailto:Apekshadave22@gmail.com"
                className="inline-flex items-center space-x-2 text-xs font-semibold px-4 py-2.5 rounded-full bg-[#5C3B88] hover:bg-[#492D70] text-white dark:bg-[#9B7CE3] dark:text-[#14101D] transition-all shadow-sm"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Get in Touch</span>
              </a>
              <a
                href="https://github.com/ApekshaDave"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-semibold px-4 py-2.5 rounded-full bg-[#F8F5FF] dark:bg-[#261D3A] border border-[#D8C7FC] dark:border-[#3E3059] text-[#2E2042] dark:text-[#F5F0FF] hover:border-[#7D58C9] transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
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

        {/* Narrative Bio */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white/80 dark:bg-[#1D172B]/90 border border-[#E9E0FA] dark:border-[#32264A] text-[#5A4E6E] dark:text-[#C5BADB] text-base leading-relaxed space-y-4">
          <p className="text-lg text-[#2E2042] dark:text-[#F5F0FF] font-semibold">
            Hi, I&apos;m Apeksha — a second-year AI &amp; Data Science student who loves turning ideas into real software.
          </p>
          <p>
            I like taking projects from a blank repo to something real people can use. That&apos;s meant building full-stack cybersecurity intelligence platforms end-to-end — frontend, backend, and deployment — leading a hackathon team to a live demo, and exploring multi-agent AI security workflows.
          </p>
          <p>
            Outside of shipping code, I&apos;m usually deep in coursework, an ongoing AI/ML programme with IIT Roorkee, solving maths puzzles, gaming, or figuring out what to build next.
          </p>
          <p className="p-4 rounded-2xl bg-[#F4EEFF] dark:bg-[#261D3A] border border-[#E2D4FA] dark:border-[#3A2E54] text-[#5C3B88] dark:text-[#D8C7FC] font-medium text-sm">
            I&apos;m currently looking for internship opportunities where I can apply practical AI and full-stack engineering skills in a high-impact environment.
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
            My Corner Moods &amp; Off-the-Clock Vibes ♡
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

      {/* Skills Matrix */}
      <section className="space-y-6">
        <div className="flex items-center space-x-2.5">
          <span className="w-8 h-8 rounded-full bg-[#EDE4FD] dark:bg-[#2D2245] flex items-center justify-center text-[#5C3B88] dark:text-[#C4B5FD]">
            <Code2 className="w-4 h-4" />
          </span>
          <h2 className="font-display text-2xl font-bold text-[#2E2042] dark:text-[#F5F0FF]">
            Skills &amp; Competencies
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] space-y-2">
            <div className="flex items-center space-x-2 text-[#2E2042] dark:text-[#F5F0FF]">
              <Terminal className="w-4 h-4 text-[#7D58C9] dark:text-[#C4B5FD]" />
              <h3 className="font-display font-bold text-base">Languages</h3>
            </div>
            <p className="text-xs text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed">
              Python, JavaScript, TypeScript, C, HTML, CSS
            </p>
          </div>

          <div className="p-5 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] space-y-2">
            <div className="flex items-center space-x-2 text-[#2E2042] dark:text-[#F5F0FF]">
              <Sparkles className="w-4 h-4 text-[#7D58C9] dark:text-[#C4B5FD]" />
              <h3 className="font-display font-bold text-base">AI/ML &amp; RAG</h3>
            </div>
            <p className="text-xs text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed">
              RAG Systems, FAISS Vector Search, LLM Integration (Llama 3.3 70B), Groq API, Prompt Engineering, Embedding Pipelines
            </p>
          </div>

          <div className="p-5 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] space-y-2">
            <div className="flex items-center space-x-2 text-[#2E2042] dark:text-[#F5F0FF]">
              <Layers className="w-4 h-4 text-[#7D58C9] dark:text-[#C4B5FD]" />
              <h3 className="font-display font-bold text-base">Frameworks &amp; Tools</h3>
            </div>
            <p className="text-xs text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed">
              React.js, Next.js, Tailwind CSS, FastAPI, Docker, Git &amp; GitHub
            </p>
          </div>

          <div className="p-5 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] space-y-2">
            <div className="flex items-center space-x-2 text-[#2E2042] dark:text-[#F5F0FF]">
              <Shield className="w-4 h-4 text-[#7D58C9] dark:text-[#C4B5FD]" />
              <h3 className="font-display font-bold text-base">Cybersecurity</h3>
            </div>
            <p className="text-xs text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed">
              Threat Intelligence, CVE Analysis, AI-assisted Threat Explanation, Security Awareness Tooling
            </p>
          </div>

          <div className="p-5 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] space-y-2 sm:col-span-2">
            <div className="flex items-center space-x-2 text-[#2E2042] dark:text-[#F5F0FF]">
              <Code2 className="w-4 h-4 text-[#7D58C9] dark:text-[#C4B5FD]" />
              <h3 className="font-display font-bold text-base">Infrastructure</h3>
            </div>
            <p className="text-xs text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed">
              Vercel Edge Deployment, Hugging Face Spaces, Memory-Mapped I/O, Distance-Based Relevance Filtering
            </p>
          </div>
        </div>
      </section>

      {/* Education & Achievements */}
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
            <div className="p-6 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display font-bold text-base text-[#2E2042] dark:text-[#F5F0FF]">
                  B.Sc. Artificial Intelligence &amp; Data Science
                </h3>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#EFE8FC] dark:bg-[#2A2040] text-[#5C3B88] dark:text-[#D8C7FC]">
                  Aug 2023 – Present
                </span>
              </div>
              <p className="text-xs text-[#695B82] dark:text-[#B6ABD0]">
                Sem 1 SGPA: 8.6 · Sem 2 SGPA: 7.92
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display font-bold text-base text-[#2E2042] dark:text-[#F5F0FF]">
                  AI/ML Industry Programme
                </h3>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FFF0F6] dark:bg-[#352038] text-[#9D3B72] dark:text-[#F5A8D0]">
                  Jan 2026 – Present (Ongoing)
                </span>
              </div>
              <p className="text-sm font-medium text-[#7D58C9] dark:text-[#C4B5FD]">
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

          <div className="p-6 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] space-y-4">
            <ul className="space-y-3 text-sm text-[#5A4E6E] dark:text-[#C5BADB]">
              <li className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#7D58C9] dark:text-[#C4B5FD] flex-shrink-0 mt-1" />
                <span>
                  <strong className="text-[#2E2042] dark:text-white">228+ GitHub contributions to date</strong> — consistent engineering output across personal and open-source codebases.
                </span>
              </li>
              <li className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#7D58C9] dark:text-[#C4B5FD] flex-shrink-0 mt-1" />
                <span>
                  Shipped <strong className="text-[#2E2042] dark:text-white">HackDecoded</strong> as a live public product with a Product Hunt launch, as sole developer.
                </span>
              </li>
              <li className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#7D58C9] dark:text-[#C4B5FD] flex-shrink-0 mt-1" />
                <span>
                  Building <strong className="text-[#2E2042] dark:text-white">Agent 8</strong>, the first of a planned 40-agent AI cybersecurity roadmap.
                </span>
              </li>
              <li className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#7D58C9] dark:text-[#C4B5FD] flex-shrink-0 mt-1" />
                <span>
                  Led a hackathon team (<strong className="text-[#2E2042] dark:text-white">GDG × Hack2Skill</strong>) to a live demo, awarded Certificate of Participation.
                </span>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
