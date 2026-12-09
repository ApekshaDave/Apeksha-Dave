import Image from 'next/image';
import { projectsData } from '@/lib/projects';
import { Github, ExternalLink, Code2 } from 'lucide-react';

export const metadata = {
  title: 'Projects — Apeksha Dave',
  description:
    'Production AI systems, cybersecurity tools, RAG assistants, and hackathon projects built by Apeksha Dave.',
};

export default function ProjectsPage() {
  return (
    <div className="space-y-10 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#EFE8FC] via-[#FAF6FF] to-[#FFF2F8] dark:from-[#261D3A] dark:via-[#201830] dark:to-[#291B33] border border-[#E2D4FA] dark:border-[#3A2E54]">
        <div className="space-y-2.5">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-white/80 dark:bg-[#1D172B] text-[#5C3B88] dark:text-[#D8C7FC] border border-[#E2D4FA] dark:border-[#3A2E54]">
            <Code2 className="w-3.5 h-3.5 text-[#9B7CE3]" />
            <span>Portfolio &amp; Systems</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#2E2042] dark:text-[#F5F0FF]">
            Projects &amp; Code <span className="text-[#9B7CE3] font-normal">♡</span>
          </h1>
          <p className="text-[#5A4E6E] dark:text-[#C5BADB] text-sm sm:text-base max-w-2xl">
            Production-grade AI systems, cybersecurity intelligence tools, and RAG applications built from blank repositories to live deployment.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-white dark:border-[#3A2E54] shadow-md -rotate-3">
            <Image
              src="/images/anya-glasses.jpg"
              alt="Locked in coding mascot"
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

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projectsData.map((project) => (
          <div
            key={project.id}
            className="group flex flex-col justify-between p-6 rounded-3xl bg-white/95 dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#32264A] hover:border-[#B89CF8] dark:hover:border-[#7D58C9] hover:-translate-y-0.5 transition-all shadow-sm"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#EFE8FC] dark:bg-[#2C2142] text-[#5C3B88] dark:text-[#D8C7FC]">
                  {project.category}
                </span>
                {project.subtitle ? (
                  <span className="text-xs font-medium text-[#7B6B96] dark:text-[#A99BC8] italic">
                    {project.subtitle}
                  </span>
                ) : (
                  project.featured && (
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FFF0F6] text-[#9D3B72] dark:bg-[#352038] dark:text-[#F5A8D0] border border-[#FAD6E5] dark:border-[#4B2C4F]">
                      Featured ♡
                    </span>
                  )
                )}
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-[#2E2042] dark:text-[#F5F0FF] group-hover:text-[#7D58C9] dark:group-hover:text-[#C4B5FD] transition-colors">
                  {project.title}
                </h2>
                <p className="text-sm text-[#5A4E6E] dark:text-[#C5BADB] leading-relaxed mt-2">
                  {project.description}
                </p>
              </div>

              {project.highlights && project.highlights.length > 0 && (
                <div className="space-y-1.5 pt-2 border-t border-[#EFE8FA] dark:border-[#2E2442]">
                  {project.highlights.map((highlight, idx) => (
                    <div key={idx} className="text-xs text-[#695B82] dark:text-[#B6ABD0] flex items-start space-x-2">
                      <span className="text-[#9B7CE3] font-bold mt-0.5">✦</span>
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-1.5 pt-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2.5 py-0.5 rounded-full bg-[#F6F2FF] dark:bg-[#281F3D] text-[#4C3570] dark:text-[#D8C7FC] border border-[#E8DFFA] dark:border-[#3A2E54]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="flex items-center space-x-4 pt-5 mt-6 border-t border-[#EFE8FA] dark:border-[#2E2442]">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#4C3570] dark:text-[#D8C7FC] hover:text-[#7D58C9] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub Repository</span>
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#7D58C9] dark:text-[#C4B5FD] hover:underline transition-colors ml-auto"
                >
                  <span>Visit Live App</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
