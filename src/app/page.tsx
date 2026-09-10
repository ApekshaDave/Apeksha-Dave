import Link from 'next/link';
import Image from 'next/image';
import { projectsData } from '@/lib/projects';
import {
  ArrowRight,
  Sparkles,
  Briefcase,
  GraduationCap,
  Award,
  Code2,
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';

export default function HomePage() {
  const featuredProjects = projectsData.filter((p) => p.featured);

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="pt-4 pb-8 border-b border-[#E8E2D8] dark:border-[#2D2D2D]">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10">
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium bg-[#F0EAE1] dark:bg-[#2A2A2A] text-navy-700 dark:text-navy-accent border border-[#E5DCB] dark:border-[#383838]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Co-Founder @ Saola AI Labs • BIT Mesra</span>
            </div>

            <div className="space-y-2">
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-stone-900 dark:text-stone-100 leading-[1.12]">
                Apeksha Dave
              </h1>
              <p className="font-serif text-xl sm:text-2xl text-navy-700 dark:text-navy-accent font-semibold">
                Builder. Co-founder. 2nd-year AI & Data Science student.
              </p>
            </div>

            <p className="text-lg text-stone-600 dark:text-stone-300 leading-relaxed font-sans max-w-2xl">
              I design and ship production-grade AI systems — from cybersecurity tools to full-stack platforms — while studying AI & Data Science at BIT Mesra.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/projects"
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-navy-700 hover:bg-navy-800 dark:bg-navy-accent dark:hover:bg-blue-600 text-white dark:text-stone-950 text-sm font-medium transition-all shadow-sm"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="mailto:Apekshadave22@gmail.com"
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl border border-[#E8E2D8] dark:border-[#333333] hover:border-navy-700 dark:hover:border-navy-accent text-stone-800 dark:text-stone-200 text-sm font-medium transition-colors"
              >
                <Mail className="w-4 h-4 text-navy-700 dark:text-navy-accent" />
                <span>Get in Touch</span>
              </a>
            </div>
          </div>

          {/* Profile Headshot */}
          <div className="relative w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 flex-shrink-0">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-navy-700/20 to-transparent dark:from-navy-accent/20 blur-md transform translate-y-2" />
            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-[#E5E0D8] dark:border-[#333333] shadow-sm">
              <Image
                src="/images/profile.png"
                alt="Apeksha Dave"
                fill
                priority
                className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-500"
                sizes="(max-width: 768px) 224px, 256px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Overview */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3 border-b border-[#E8E2D8] dark:border-[#2D2D2D] pb-3">
          <Sparkles className="w-5 h-5 text-navy-700 dark:text-navy-accent" />
          <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
            About Me
          </h2>
        </div>
        <div className="prose prose-stone dark:prose-invert max-w-3xl text-stone-700 dark:text-stone-300 text-base leading-relaxed space-y-4 font-sans">
          <p>
            Hi, I&apos;m <strong className="text-stone-900 dark:text-stone-100 font-semibold">Apeksha</strong> — a second-year AI & Data Science student at BIT Mesra, Jaipur, and Co-founder of <strong className="text-stone-900 dark:text-stone-100 font-semibold">Saola AI Labs</strong>, a cybersecurity-focused startup.
          </p>
          <p>
            I like taking ideas from a blank repo to something real people can use. That&apos;s meant building a full cybersecurity intelligence platform end-to-end — frontend, backend, and deployment — leading a hackathon team to a live demo, and now working through a 40-agent security roadmap one agent at a time.
          </p>
          <p>
            Outside of shipping code, I&apos;m usually deep in coursework, an ongoing AI/ML programme with IIT Roorkee, or figuring out what to build next.
          </p>
          <p className="font-medium text-navy-700 dark:text-navy-accent">
            I&apos;m currently looking for internship opportunities where I can apply practical AI and full-stack engineering skills in a high-impact environment.
          </p>
        </div>
        <div className="pt-2">
          <Link
            href="/about"
            className="inline-flex items-center space-x-1.5 text-sm font-semibold text-navy-700 dark:text-navy-accent hover:underline"
          >
            <span>Learn more about my background & skills</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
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
              <span className="text-navy-700 dark:text-navy-accent mt-1">•</span>
              <span>Co-founded a cybersecurity-focused AI startup; co-own the engineering roadmap, product strategy, and business development.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-navy-700 dark:text-navy-accent mt-1">•</span>
              <span>Primary engineer for HackDecoded — an AI cybersecurity intelligence platform that translates CVE vulnerabilities and threat intel into plain language, calibrated to the reader&apos;s expertise.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-navy-700 dark:text-navy-accent mt-1">•</span>
              <span>Designed and shipped the company&apos;s public-facing website and product UI/UX end-to-end, including the full React.js frontend.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-navy-700 dark:text-navy-accent mt-1">•</span>
              <span>Took the product from concept to a live, public release — including a Product Hunt launch.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Featured Projects Grid */}
      <section className="space-y-8">
        <div className="flex items-end justify-between border-b border-[#E8E2D8] dark:border-[#2D2D2D] pb-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 font-sans">
              Featured Work
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100 mt-1">
              Projects & Systems
            </h2>
          </div>
          <Link
            href="/projects"
            className="group inline-flex items-center space-x-1.5 text-sm font-medium text-navy-700 dark:text-navy-accent hover:underline"
          >
            <span>View all projects</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((project) => (
            <div
              key={project.id}
              className="group p-6 rounded-2xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] hover:border-stone-400 dark:hover:border-stone-600 transition-all shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-navy-50 text-navy-700 dark:bg-navy-900/60 dark:text-navy-accent border border-navy-100 dark:border-navy-800">
                    {project.category}
                  </span>
                  {project.subtitle && (
                    <span className="text-[11px] font-medium text-stone-500 dark:text-stone-400 italic">
                      {project.subtitle}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100 group-hover:text-navy-700 dark:group-hover:text-navy-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed mt-2">
                    {project.description}
                  </p>
                </div>

                {project.highlights && project.highlights.length > 0 && (
                  <ul className="space-y-1.5 pt-1">
                    {project.highlights.map((item, idx) => (
                      <li key={idx} className="text-xs text-stone-600 dark:text-stone-400 flex items-start space-x-1.5">
                        <span className="text-navy-700 dark:text-navy-accent font-bold mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="space-y-4 pt-4 border-t border-stone-100 dark:border-stone-800 mt-6">
                <div className="flex flex-wrap gap-1">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 font-medium"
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
                      className="inline-flex items-center space-x-1 text-xs font-semibold text-stone-700 dark:text-stone-300 hover:text-navy-700 dark:hover:text-navy-accent transition-colors"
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
                      className="inline-flex items-center space-x-1 text-xs font-semibold text-navy-700 dark:text-navy-accent hover:underline transition-colors ml-auto"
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

      {/* Skills Matrix */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3 border-b border-[#E8E2D8] dark:border-[#2D2D2D] pb-3">
          <Code2 className="w-5 h-5 text-navy-700 dark:text-navy-accent" />
          <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
            Technical Skills
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] space-y-2">
            <h3 className="font-serif font-bold text-sm text-stone-900 dark:text-stone-100">
              Languages
            </h3>
            <p className="text-xs text-stone-600 dark:text-stone-300">
              Python, JavaScript, C, HTML, CSS
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] space-y-2">
            <h3 className="font-serif font-bold text-sm text-stone-900 dark:text-stone-100">
              AI/ML & RAG
            </h3>
            <p className="text-xs text-stone-600 dark:text-stone-300">
              RAG Systems, FAISS Vector Search, LLM Integration (Llama 3.3 70B), Groq API, Prompt Engineering, Embedding Pipelines
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] space-y-2">
            <h3 className="font-serif font-bold text-sm text-stone-900 dark:text-stone-100">
              Frameworks & Tools
            </h3>
            <p className="text-xs text-stone-600 dark:text-stone-300">
              React.js, FastAPI, Docker, Git & GitHub
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] space-y-2">
            <h3 className="font-serif font-bold text-sm text-stone-900 dark:text-stone-100">
              Cybersecurity
            </h3>
            <p className="text-xs text-stone-600 dark:text-stone-300">
              Threat Intelligence, CVE Analysis, AI-assisted Threat Explanation, Security Awareness Tooling
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] space-y-2 col-span-1 sm:col-span-2 md:col-span-2">
            <h3 className="font-serif font-bold text-sm text-stone-900 dark:text-stone-100">
              Infrastructure & Engineering
            </h3>
            <p className="text-xs text-stone-600 dark:text-stone-300">
              Vercel Edge Deployment, Hugging Face Spaces, Memory-Mapped I/O, Distance-Based Relevance Filtering
            </p>
          </div>
        </div>
      </section>

      {/* Education & Achievements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Education */}
        <section className="space-y-6">
          <div className="flex items-center space-x-3 border-b border-[#E8E2D8] dark:border-[#2D2D2D] pb-3">
            <GraduationCap className="w-5 h-5 text-navy-700 dark:text-navy-accent" />
            <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
              Education
            </h2>
          </div>

          <div className="space-y-4">
            <div className="p-5 rounded-xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-1">
                <h3 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100">
                  B.Sc. Artificial Intelligence & Data Science
                </h3>
                <span className="text-[11px] font-semibold text-stone-500">Aug 2023 – Present</span>
              </div>
              <p className="text-xs font-semibold text-navy-700 dark:text-navy-accent">
                BIT Mesra, Jaipur Campus
              </p>
              <p className="text-xs text-stone-600 dark:text-stone-400">
                Sem 1 SGPA: 8.6 · Sem 2 SGPA: 7.92
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-1">
                <h3 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100">
                  AI/ML Industry Programme
                </h3>
                <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-400">Jan 2026 – Present (Ongoing)</span>
              </div>
              <p className="text-xs font-semibold text-navy-700 dark:text-navy-accent">
                IIT Roorkee
              </p>
              <p className="text-xs text-stone-600 dark:text-stone-400">
                6-month industry-aligned programme covering advanced ML, deep learning architectures, and production deployment pipelines
              </p>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="space-y-6">
          <div className="flex items-center space-x-3 border-b border-[#E8E2D8] dark:border-[#2D2D2D] pb-3">
            <Award className="w-5 h-5 text-navy-700 dark:text-navy-accent" />
            <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
              Achievements
            </h2>
          </div>

          <div className="p-5 rounded-xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] space-y-3">
            <ul className="text-xs text-stone-600 dark:text-stone-300 space-y-3 font-sans">
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                <span><strong className="text-stone-900 dark:text-stone-100">228+ GitHub contributions</strong> to date — consistent, active engineering output across personal and startup codebases.</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>Shipped <strong className="text-stone-900 dark:text-stone-100">HackDecoded</strong> as a live public product with a Product Hunt launch, as sole developer.</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>Building <strong className="text-stone-900 dark:text-stone-100">Agent 8</strong>, the first of a planned 40-agent AI cybersecurity roadmap.</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>Led a hackathon team (<strong className="text-stone-900 dark:text-stone-100">GDG × Hack2Skill</strong>) to a live demo, awarded Certificate of Participation.</span>
              </li>
            </ul>
          </div>
        </section>
      </div>

      {/* Contact CTA Section */}
      <section className="p-8 sm:p-10 rounded-2xl bg-[#F0EAE1] dark:bg-[#222222] border border-[#E5DCB] dark:border-[#333333] space-y-6 shadow-sm">
        <div className="space-y-3 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-navy-700 dark:text-navy-accent font-sans">
            Get In Touch
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 dark:text-stone-100">
            Let&apos;s Build Something Impactful Together.
          </h2>
          <p className="text-stone-600 dark:text-stone-300 text-sm leading-relaxed font-sans">
            I&apos;m currently open to internships and collaborations in AI, full-stack engineering, and cybersecurity.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="mailto:Apekshadave22@gmail.com"
            className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-navy-700 text-white dark:bg-navy-accent dark:text-stone-950 text-xs font-semibold hover:opacity-90 transition-opacity"
          >
            <Mail className="w-4 h-4" />
            <span>Apekshadave22@gmail.com</span>
          </a>
          <a
            href="https://github.com/ApekshaDave"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-navy-700 dark:hover:border-navy-accent text-xs font-medium transition-colors bg-white/50 dark:bg-stone-800/50"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/apeksha-dave-39a339240"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-navy-700 dark:hover:border-navy-accent text-xs font-medium transition-colors bg-white/50 dark:bg-stone-800/50"
          >
            <Linkedin className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>
        </div>
      </section>
    </div>
  );
}

