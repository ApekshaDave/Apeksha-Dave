import Image from 'next/image';
import {
  Github,
  ExternalLink,
  Code2,
  BookMarked,
  Sprout,
  Server,
  Brain,
  Terminal,
  FolderGit2,
  CheckCircle2,
} from 'lucide-react';
import { projectsData } from '@/lib/projects';

export const metadata = {
  title: 'Projects & Engineering Journey — Apeksha Dave',
  description:
    'Projects, experiments, practice code, and my engineering journey log on GitHub — always curious, always learning, always building.',
};

const journeyTracks = [
  {
    step: '01 · Exploring Behind the Scenes',
    title: 'Backend Development',
    description:
      'Building APIs, server-side logic, and understanding how backend systems and databases work under the hood.',
    stack: ['FastAPI', 'Next.js', 'Node.js', 'PostgreSQL'],
    icon: Server,
  },
  {
    step: '02 · Core Focus',
    title: 'Artificial Intelligence & Machine Learning',
    description:
      'Exploring AI/ML concepts, experimenting with models, and connecting theory from my AI & DS degree with real code.',
    stack: ['Python', 'AI / ML'],
    icon: Brain,
  },
  {
    step: '03 · Daily Practice',
    title: 'Experiments & Practice Code',
    description:
      'Sharing practice code, problem solving, and everything I build along my software engineering learning journey.',
    stack: ['C', 'Python', 'TypeScript'],
    icon: Terminal,
  },
];

export default function ProjectsPage() {
  return (
    <div className="space-y-12 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#EFE8FC] via-[#FAF6FF] to-[#FFF2F8] dark:from-[#261D3A] dark:via-[#201830] dark:to-[#291B33] border border-[#E2D4FA] dark:border-[#3A2E54]">
        <div className="space-y-2.5">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-white/80 dark:bg-[#1D172B] text-[#5C3B88] dark:text-[#D8C7FC] border border-[#E2D4FA] dark:border-[#3A2E54]">
            <Code2 className="w-3.5 h-3.5 text-[#7D58C9] dark:text-[#9B7CE3]" aria-hidden="true" />
            <span>Building Journey</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#2E2042] dark:text-[#F5F0FF]">
            Projects &amp; Journey <span className="text-[#7D58C9] dark:text-[#9B7CE3] font-normal">♡</span>
          </h1>
          <p className="text-[#5A4E6E] dark:text-[#C5BADB] text-sm sm:text-base max-w-2xl leading-relaxed">
            Full-stack systems, AI/ML products, security tools, and experiments I build along my engineering journey. Always curious, always learning, always building. ✨
          </p>
        </div>

        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-white dark:border-[#3A2E54] shadow-md -rotate-3">
            <Image
              src="/images/profile-anya.jpg"
              alt="Apeksha profile mascot"
              fill
              className="object-cover"
              sizes="80px"
            />
          </div>
          <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-white dark:border-[#3A2E54] shadow-md rotate-3">
            <Image
              src="/images/hero-cat.jpg"
              alt="Studying cat with glasses"
              fill
              className="object-cover"
              sizes="80px"
            />
          </div>
        </div>
      </div>

      {/* Featured Projects */}
      <section aria-labelledby="featured-projects-heading" className="space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center space-x-2 text-sm font-semibold text-[#5C3B88] dark:text-[#C4B5FD]">
            <FolderGit2 className="w-4 h-4 text-[#7D58C9] dark:text-[#9B7CE3]" aria-hidden="true" />
            <h2 id="featured-projects-heading" className="font-display text-xl sm:text-2xl font-bold text-[#2E2042] dark:text-[#F5F0FF]">
              Featured Projects
            </h2>
          </div>
          <span className="text-xs font-mono text-[#675782] dark:text-[#A99BC8]">
            {projectsData.length} builds
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projectsData.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between p-6 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E2D4FA] dark:border-[#32264A] hover:border-[#9B7CE3] dark:hover:border-[#7D58C9] motion-safe:hover:-translate-y-1 hover:shadow-md transition-all shadow-sm space-y-5"
            >
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#EFE8FC] dark:bg-[#2C2142] text-[#5C3B88] dark:text-[#D8C7FC]">
                    {project.category}
                  </span>
                  {project.subtitle && (
                    <span className="text-xs font-medium text-[#675782] dark:text-[#A99BC8]">
                      {project.subtitle}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-[#2E2042] dark:text-[#F5F0FF] group-hover:text-[#5C3B88] dark:group-hover:text-[#C4B5FD] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed mt-2">
                    {project.description}
                  </p>
                </div>

                {project.highlights && project.highlights.length > 0 && (
                  <ul className="space-y-1.5 pt-1">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[#7D58C9] dark:text-[#9B7CE3] flex-shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="space-y-4 pt-4 border-t border-[#EFE8FA] dark:border-[#2E2442]">
                <div className="space-y-2">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#675782] dark:text-[#A99BC8]">
                    Stack
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[#F6F2FF] dark:bg-[#281F3D] text-[#4C3570] dark:text-[#D8C7FC] border border-[#E8DFFA] dark:border-[#3A2E54] font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {(project.githubUrl || project.demoUrl) && (
                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} live demo`}
                        className="inline-flex items-center space-x-1.5 text-xs font-semibold px-4 py-2 rounded-full bg-[#5C3B88] hover:bg-[#492D70] dark:bg-[#9B7CE3] dark:hover:bg-[#B89CF8] text-white dark:text-[#14101D] shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7CE3]"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className="inline-flex items-center space-x-1.5 text-xs font-semibold px-4 py-2 rounded-full bg-[#F8F5FF] dark:bg-[#261D3A] border border-[#D8C7FC] dark:border-[#3E3059] text-[#2E2042] dark:text-[#F5F0FF] hover:border-[#7D58C9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7CE3]"
                      >
                        <Github className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Featured Engineering Journey Log Callout */}
      <section className="p-6 sm:p-8 rounded-3xl bg-white/95 dark:bg-[#1D172B] border-2 border-[#D8C7FC] dark:border-[#4B3B6B] shadow-md space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EFE8FC] dark:bg-[#2C2142] text-[#5C3B88] dark:text-[#D8C7FC]">
              <BookMarked className="w-3.5 h-3.5 text-[#7D58C9] dark:text-[#9B7CE3]" aria-hidden="true" />
              <span>Engineering Journey Log</span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2E2042] dark:text-[#F5F0FF]">
              Following Along as I Build &amp; Learn ♡
            </h2>

            <p className="text-sm sm:text-base text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed">
              I&apos;m actively maintaining an <strong className="text-[#2E2042] dark:text-white">Engineering Journey Log</strong> on GitHub where I document my projects, experiments, practice code, and everything I&apos;m learning across Backend Development, AI/ML, and Software Engineering. Do check out my GitHub for it!
            </p>
          </div>

          <a
            href="https://github.com/ApekshaDave"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center space-x-2.5 px-6 py-3.5 rounded-full bg-[#5C3B88] hover:bg-[#492D70] dark:bg-[#9B7CE3] dark:hover:bg-[#B89CF8] text-white dark:text-[#14101D] text-sm font-semibold shadow-md transition-all flex-shrink-0 motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7CE3]"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            <span>Check Out My GitHub</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Journey Timeline / Building Tracks */}
      <section aria-labelledby="building-tracks-heading" className="space-y-5">
        <div className="flex items-center space-x-2 text-sm font-semibold text-[#5C3B88] dark:text-[#C4B5FD]">
          <Sprout className="w-4 h-4 text-[#7D58C9] dark:text-[#9B7CE3]" aria-hidden="true" />
          <h2 id="building-tracks-heading" className="font-display text-xl sm:text-2xl font-bold text-[#2E2042] dark:text-[#F5F0FF]">
            What I&apos;m Building &amp; Exploring
          </h2>
        </div>

        <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-2 sm:before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-[#E2D4FA] dark:before:bg-[#34284D]">
          {journeyTracks.map((track) => {
            const Icon = track.icon;
            return (
              <div key={track.title} className="relative">
                {/* Timeline dot */}
                <span className="absolute -left-[27px] sm:-left-[35px] top-6 w-3.5 h-3.5 rounded-full bg-[#9B7CE3] ring-4 ring-[#F8F5FF] dark:ring-[#14101D]" />

                <div className="group p-6 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] hover:border-[#B89CF8] dark:hover:border-[#7D58C9] transition-all shadow-sm space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#EFE8FC] dark:bg-[#2C2142] text-[#5C3B88] dark:text-[#D8C7FC]">
                      {track.step}
                    </span>
                    <Icon className="w-4 h-4 text-[#7D58C9] dark:text-[#9B7CE3]" aria-hidden="true" />
                  </div>

                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#2E2042] dark:text-[#F5F0FF] group-hover:text-[#5C3B88] dark:group-hover:text-[#C4B5FD] transition-colors">
                      {track.title}
                    </h3>
                    <p className="text-sm text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed mt-2">
                      {track.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#EFE8FA] dark:border-[#2E2442]">
                    {track.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[#F6F2FF] dark:bg-[#281F3D] text-[#4C3570] dark:text-[#D8C7FC] border border-[#E8DFFA] dark:border-[#3A2E54] font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
