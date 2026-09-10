import Image from 'next/image';
import {
  GraduationCap,
  Briefcase,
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
} from 'lucide-react';

export const metadata = {
  title: 'About — Apeksha Dave',
  description:
    'Background, experience, skills, education, and achievements of Apeksha Dave — Co-Founder at Saola AI Labs LLP and AI & Data Science student at BIT Mesra.',
};

export default function AboutPage() {
  return (
    <div className="space-y-16 max-w-3xl mx-auto">
      {/* Hero & Profile Header */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 border-b border-[#E8E2D8] dark:border-[#2D2D2D] pb-10">
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 flex-shrink-0 rounded-2xl overflow-hidden border-2 border-stone-300 dark:border-stone-700 shadow-md">
            <Image
              src="/images/profile.png"
              alt="Apeksha Dave Headshot"
              fill
              priority
              className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-500"
              sizes="224px"
            />
          </div>

          <div className="space-y-4 text-center md:text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium bg-[#F0EAE1] dark:bg-[#2A2A2A] text-navy-700 dark:text-navy-accent border border-[#E5DCB] dark:border-[#383838]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Builder · Co-founder · 2nd-year AI & Data Science student</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 dark:text-stone-100">
              Apeksha Dave
            </h1>

            <p className="text-stone-600 dark:text-stone-300 text-base leading-relaxed">
              I design and ship production-grade AI systems — from cybersecurity tools to full-stack platforms — while studying AI & Data Science at BIT Mesra.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
              <a
                href="mailto:Apekshadave22@gmail.com"
                className="inline-flex items-center space-x-2 text-xs font-semibold px-3.5 py-2 rounded-lg bg-navy-700 text-white dark:bg-navy-accent dark:text-stone-950 hover:opacity-90 transition-opacity"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Get in Touch</span>
              </a>
              <a
                href="https://github.com/ApekshaDave"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-medium px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-navy-700 dark:hover:border-navy-accent transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/apeksha-dave-39a339240"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-medium px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-navy-700 dark:hover:border-navy-accent transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Narrative Bio */}
        <div className="prose prose-stone dark:prose-invert max-w-none text-stone-700 dark:text-stone-300 text-base leading-relaxed space-y-4 font-sans">
          <p className="text-lg text-stone-900 dark:text-stone-100 font-medium">
            Hi, I&apos;m Apeksha — a second-year AI & Data Science student at BIT Mesra, Jaipur, and Co-founder of Saola AI Labs, a cybersecurity-focused startup.
          </p>
          <p>
            I like taking ideas from a blank repo to something real people can use. That&apos;s meant building a full cybersecurity intelligence platform end-to-end — frontend, backend, and deployment — leading a hackathon team to a live demo, and now working through a 40-agent security roadmap one agent at a time.
          </p>
          <p>
            Outside of shipping code, I&apos;m usually deep in coursework, an ongoing AI/ML programme with IIT Roorkee, or figuring out what to build next.
          </p>
          <p className="p-4 rounded-xl bg-navy-50/50 dark:bg-navy-900/20 border border-navy-100 dark:border-navy-800 text-navy-800 dark:text-navy-accent font-medium text-sm">
            I&apos;m currently looking for internship opportunities where I can apply practical AI and full-stack engineering skills in a high-impact environment.
          </p>
        </div>
      </section>

      {/* Experience Section */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3 border-b border-[#E8E2D8] dark:border-[#2D2D2D] pb-3">
          <Briefcase className="w-5 h-5 text-navy-700 dark:text-navy-accent" />
          <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
            Experience
          </h2>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] space-y-4 shadow-sm">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-100 dark:border-stone-800 pb-3">
            <div>
              <h3 className="font-serif font-bold text-xl text-stone-900 dark:text-stone-100">
                Co-Founder & Lead Software Engineer
              </h3>
              <p className="text-sm font-semibold text-navy-700 dark:text-navy-accent">
                Saola AI Labs LLP
              </p>
            </div>
            <span className="text-xs font-semibold text-stone-500 dark:text-stone-400 font-sans">
              Cybersecurity & IT Auditing Startup · Delhi / Remote · 2026 – Present
            </span>
          </div>

          <ul className="text-sm text-stone-600 dark:text-stone-300 space-y-2.5 font-sans">
            <li className="flex items-start space-x-2">
              <span className="text-navy-700 dark:text-navy-accent font-bold mt-0.5">•</span>
              <span>Co-founded a cybersecurity-focused AI startup; co-own the engineering roadmap, product strategy, and business development.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-navy-700 dark:text-navy-accent font-bold mt-0.5">•</span>
              <span>Primary engineer for HackDecoded — an AI cybersecurity intelligence platform that translates CVE vulnerabilities and threat intel into plain language, calibrated to the reader&apos;s expertise.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-navy-700 dark:text-navy-accent font-bold mt-0.5">•</span>
              <span>Designed and shipped the company&apos;s public-facing website and product UI/UX end-to-end, including the full React.js frontend.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-navy-700 dark:text-navy-accent font-bold mt-0.5">•</span>
              <span>Took the product from concept to a live, public release — including a Product Hunt launch.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Skills Matrix */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3 border-b border-[#E8E2D8] dark:border-[#2D2D2D] pb-3">
          <Code2 className="w-5 h-5 text-navy-700 dark:text-navy-accent" />
          <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
            Skills & Competencies
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] space-y-2">
            <div className="flex items-center space-x-2 text-stone-900 dark:text-stone-100">
              <Terminal className="w-4 h-4 text-navy-700 dark:text-navy-accent" />
              <h3 className="font-serif font-bold text-base">Languages</h3>
            </div>
            <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed font-sans">
              Python, JavaScript, C, HTML, CSS
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] space-y-2">
            <div className="flex items-center space-x-2 text-stone-900 dark:text-stone-100">
              <Sparkles className="w-4 h-4 text-navy-700 dark:text-navy-accent" />
              <h3 className="font-serif font-bold text-base">AI/ML & RAG</h3>
            </div>
            <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed font-sans">
              RAG Systems, FAISS Vector Search, LLM Integration (Llama 3.3 70B), Groq API, Prompt Engineering, Embedding Pipelines
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] space-y-2">
            <div className="flex items-center space-x-2 text-stone-900 dark:text-stone-100">
              <Layers className="w-4 h-4 text-navy-700 dark:text-navy-accent" />
              <h3 className="font-serif font-bold text-base">Frameworks & Tools</h3>
            </div>
            <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed font-sans">
              React.js, FastAPI, Docker, Git & GitHub
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] space-y-2">
            <div className="flex items-center space-x-2 text-stone-900 dark:text-stone-100">
              <Shield className="w-4 h-4 text-navy-700 dark:text-navy-accent" />
              <h3 className="font-serif font-bold text-base">Cybersecurity</h3>
            </div>
            <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed font-sans">
              Threat Intelligence, CVE Analysis, AI-assisted Threat Explanation, Security Awareness Tooling
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] space-y-2 sm:col-span-2">
            <div className="flex items-center space-x-2 text-stone-900 dark:text-stone-100">
              <Code2 className="w-4 h-4 text-navy-700 dark:text-navy-accent" />
              <h3 className="font-serif font-bold text-base">Infrastructure</h3>
            </div>
            <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed font-sans">
              Vercel Edge Deployment, Hugging Face Spaces, Memory-Mapped I/O, Distance-Based Relevance Filtering
            </p>
          </div>
        </div>
      </section>

      {/* Education Timeline */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3 border-b border-[#E8E2D8] dark:border-[#2D2D2D] pb-3">
          <GraduationCap className="w-5 h-5 text-navy-700 dark:text-navy-accent" />
          <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
            Education
          </h2>
        </div>

        <div className="space-y-4">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
                B.Sc. Artificial Intelligence & Data Science
              </h3>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-blue-100 text-blue-900 dark:bg-blue-900/40 dark:text-blue-300 font-sans">
                Aug 2023 – Present
              </span>
            </div>
            <p className="text-sm font-medium text-navy-700 dark:text-navy-accent">
              BIT Mesra, Jaipur Campus
            </p>
            <p className="text-xs text-stone-600 dark:text-stone-400 font-sans">
              Sem 1 SGPA: 8.6 · Sem 2 SGPA: 7.92
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
                AI/ML Industry Programme
              </h3>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-300 font-sans">
                Jan 2026 – Present (Ongoing)
              </span>
            </div>
            <p className="text-sm font-medium text-navy-700 dark:text-navy-accent">
              IIT Roorkee
            </p>
            <p className="text-xs text-stone-600 dark:text-stone-400 font-sans">
              6-month industry-aligned programme covering advanced ML, deep learning architectures, and production deployment pipelines
            </p>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3 border-b border-[#E8E2D8] dark:border-[#2D2D2D] pb-3">
          <Award className="w-5 h-5 text-navy-700 dark:text-navy-accent" />
          <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
            Achievements
          </h2>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] space-y-4">
          <ul className="space-y-3.5 text-sm text-stone-700 dark:text-stone-300 font-sans">
            <li className="flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>
                <strong className="text-stone-900 dark:text-stone-100">228+ GitHub contributions to date</strong> — consistent, active engineering output across personal and startup codebases.
              </span>
            </li>
            <li className="flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>
                Shipped <strong className="text-stone-900 dark:text-stone-100">HackDecoded</strong> as a live public product with a Product Hunt launch, as sole developer.
              </span>
            </li>
            <li className="flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>
                Building <strong className="text-stone-900 dark:text-stone-100">Agent 8</strong>, the first of a planned 40-agent AI cybersecurity roadmap.
              </span>
            </li>
            <li className="flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>
                Led a hackathon team (<strong className="text-stone-900 dark:text-stone-100">GDG × Hack2Skill</strong>) to a live demo, awarded Certificate of Participation.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="p-8 rounded-2xl bg-[#F0EAE1] dark:bg-[#222222] border border-[#E5DCB] dark:border-[#333333] space-y-4 text-center md:text-left">
        <h3 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
          Interested in working together?
        </h3>
        <p className="text-sm text-stone-600 dark:text-stone-300 max-w-xl font-sans">
          I&apos;m currently open to internships and collaborations in AI, full-stack engineering, and cybersecurity.
        </p>
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
          <a
            href="mailto:Apekshadave22@gmail.com"
            className="inline-flex items-center space-x-2 text-xs font-semibold px-4 py-2.5 rounded-lg bg-navy-700 text-white dark:bg-navy-accent dark:text-stone-950 hover:opacity-90 transition-opacity"
          >
            <Mail className="w-4 h-4" />
            <span>Apekshadave22@gmail.com</span>
          </a>
          <a
            href="https://github.com/ApekshaDave"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center space-x-2 text-xs font-medium px-4 py-2.5 rounded-lg border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-navy-700 dark:hover:border-navy-accent transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>github.com/ApekshaDave</span>
          </a>
          <a
            href="https://www.linkedin.com/in/apeksha-dave-39a339240"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center space-x-2 text-xs font-medium px-4 py-2.5 rounded-lg border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-navy-700 dark:hover:border-navy-accent transition-colors"
          >
            <Linkedin className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>
        </div>
      </section>
    </div>
  );
}

