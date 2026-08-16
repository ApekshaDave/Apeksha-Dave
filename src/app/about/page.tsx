import Image from 'next/image';
import Link from 'next/link';
import { GraduationCap, Briefcase, Code2, Users, Mail, Github, Linkedin, Twitter, Sparkles } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="space-y-16 max-w-3xl mx-auto">
      {/* Editorial Hero & Headshot Header */}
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
              <span>AI/ML Student & Startup Co-Founder</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 dark:text-stone-100">
              Apeksha Dave
            </h1>

            <p className="text-stone-600 dark:text-stone-300 text-base leading-relaxed">
              Co-Founder at Saolla AI Labs & BSc AI & Data Science Student at BIT Mesra, Jaipur Campus. 
              Building intelligent products across healthcare, travel tech, and cybersecurity.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
              <a
                href="mailto:contact@apekshadave.com"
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
                href="https://www.linkedin.com/in/apeksha-dave-39a339240/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-medium px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-navy-700 dark:hover:border-navy-accent transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://x.com/apekshadave4"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-medium px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-navy-700 dark:hover:border-navy-accent transition-colors"
              >
                <Twitter className="w-3.5 h-3.5" />
                <span>X / Twitter</span>
              </a>
            </div>
          </div>
        </div>

        {/* Narrative Bio */}
        <div className="prose prose-stone dark:prose-invert max-w-none text-stone-700 dark:text-stone-300 text-base leading-relaxed space-y-4 font-sans">
          <p className="text-lg text-stone-900 dark:text-stone-100 font-medium">
            I&apos;m a second-year BSc AI & Data Science student at BIT Mesra, Jaipur Campus, alongside an AI & ML certification from IIT Roorkee.
          </p>
          <p>
            Alongside coursework, I co-founded <strong className="text-stone-900 dark:text-stone-100 font-semibold">Saolla AI Labs</strong>, where I work across different domains — from <strong className="text-stone-900 dark:text-stone-100 font-semibold">Dr. Owl</strong>, a medical chatbot built on FastAPI and Groq&apos;s Llama 3.3 70B, to <strong className="text-stone-900 dark:text-stone-100 font-semibold">VoyageAI</strong>, a production multi-tenant B2B travel SaaS platform built on NestJS and PostgreSQL, to <strong className="text-stone-900 dark:text-stone-100 font-semibold">Hack-Decoded</strong>, a CVE lookup and threat intelligence tool. I&apos;m also building <strong className="text-stone-900 dark:text-stone-100 font-semibold">Agent 8</strong>, the first in a planned series of 40 AI-powered cybersecurity agents.
          </p>
          <p>
            I&apos;m also an active member of the <strong className="text-stone-900 dark:text-stone-100 font-semibold">Global AI Jaipur community</strong>, where I organize hands-on workshops to help beginners get into AI.
          </p>
        </div>
      </section>

      {/* Experience Section */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3 border-b border-[#E8E2D8] dark:border-[#2D2D2D] pb-3">
          <Briefcase className="w-5 h-5 text-navy-700 dark:text-navy-accent" />
          <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
            Work & Leadership
          </h2>
        </div>

        <div className="space-y-8 pl-2">
          {/* Role 1 */}
          <div className="relative pl-6 border-l-2 border-stone-300 dark:border-stone-700 space-y-2">
            <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-navy-700 dark:bg-navy-accent" />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
                Co-Founder & AI Product Architect
              </h3>
              <span className="text-xs font-semibold text-stone-500 dark:text-stone-400 font-sans">
                Saolla AI Labs
              </span>
            </div>
            <ul className="text-sm text-stone-600 dark:text-stone-300 list-disc list-inside space-y-1 pt-1">
              <li>Building production AI applications: <strong>Dr. Owl</strong> (FastAPI + Groq Llama 3.3 70B), <strong>VoyageAI</strong> (NestJS + PostgreSQL B2B SaaS), and <strong>Hack-Decoded</strong>.</li>
              <li>Architecting <strong>Agent 8</strong>, the initial autonomous AI agent in a planned ecosystem of 40 cybersecurity agents.</li>
            </ul>
          </div>

          {/* Role 2 */}
          <div className="relative pl-6 border-l-2 border-stone-300 dark:border-stone-700 space-y-2">
            <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-stone-400 dark:bg-stone-600" />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
                Community Organizer & AI Educator
              </h3>
              <span className="text-xs font-semibold text-stone-500 dark:text-stone-400 font-sans">
                Global AI Jaipur
              </span>
            </div>
            <p className="text-sm text-stone-600 dark:text-stone-300 pt-1">
              Organizing hands-on AI workshops, hackathons, and technical sessions to onboard students and developers into modern machine learning and LLM development.
            </p>
          </div>
        </div>
      </section>

      {/* Education Timeline */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3 border-b border-[#E8E2D8] dark:border-[#2D2D2D] pb-3">
          <GraduationCap className="w-5 h-5 text-navy-700 dark:text-navy-accent" />
          <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100">
            Education Timeline
          </h2>
        </div>

        <div className="space-y-4">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
                BSc AI & Data Science
              </h3>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-blue-100 text-blue-900 dark:bg-blue-900/40 dark:text-blue-300 font-sans">
                Second Year
              </span>
            </div>
            <p className="text-sm font-medium text-navy-700 dark:text-navy-accent">
              BIT Mesra, Jaipur Campus
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
                AI & ML Certification
              </h3>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-300 font-sans">
                In Progress
              </span>
            </div>
            <p className="text-sm font-medium text-navy-700 dark:text-navy-accent">
              IIT Roorkee
            </p>
          </div>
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
            <h4 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100">
              AI / ML & Agents
            </h4>
            <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
              FastAPI, Groq Llama 3.3 70B, RAG, PyTorch, Autonomous AI Agents, Threat Intelligence.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] space-y-2">
            <h4 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100">
              Full-Stack & Backend
            </h4>
            <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
              NestJS, PostgreSQL, Next.js, React, TypeScript, Python, Docker, Tailwind CSS.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
