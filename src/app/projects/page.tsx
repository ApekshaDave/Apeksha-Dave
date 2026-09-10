import { projectsData } from '@/lib/projects';
import { Github, ExternalLink, Sparkles } from 'lucide-react';

export const metadata = {
  title: 'Projects — Apeksha Dave',
  description:
    'Production AI systems, cybersecurity tools, RAG assistants, and hackathon projects built by Apeksha Dave.',
};

export default function ProjectsPage() {
  return (
    <div className="space-y-10 max-w-4xl mx-auto">
      {/* Header */}
      <div className="space-y-3 border-b border-[#E8E2D8] dark:border-[#2D2D2D] pb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-navy-700 dark:text-navy-accent font-sans">
          Portfolio & Systems
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-stone-900 dark:text-stone-100">
          Projects & Code
        </h1>
        <p className="text-stone-600 dark:text-stone-300 text-base max-w-2xl font-sans">
          Production-grade AI systems, cybersecurity intelligence tools, and hardware/RAG applications built from blank repositories to live deployment.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projectsData.map((project) => (
          <div
            key={project.id}
            className="group flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] hover:border-stone-400 dark:hover:border-stone-600 transition-all shadow-sm"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#F0EAE1] dark:bg-[#2D2D2D] text-stone-700 dark:text-stone-300">
                  {project.category}
                </span>
                {project.subtitle ? (
                  <span className="text-[11px] font-medium text-amber-800 dark:text-amber-300 italic">
                    {project.subtitle}
                  </span>
                ) : (
                  project.featured && (
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-navy-50 text-navy-700 dark:bg-navy-900/60 dark:text-navy-accent border border-navy-100 dark:border-navy-800">
                      Featured
                    </span>
                  )
                )}
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100 group-hover:text-navy-700 dark:group-hover:text-navy-accent transition-colors">
                  {project.title}
                </h2>
                <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed mt-2 font-sans">
                  {project.description}
                </p>
              </div>

              {project.highlights && project.highlights.length > 0 && (
                <div className="space-y-1.5 pt-2 border-t border-stone-100 dark:border-stone-800">
                  {project.highlights.map((highlight, idx) => (
                    <div key={idx} className="text-xs text-stone-600 dark:text-stone-300 flex items-start space-x-1.5 font-sans">
                      <span className="text-navy-700 dark:text-navy-accent font-bold mt-0.5">•</span>
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-1.5 pt-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2.5 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-700 font-sans"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="flex items-center space-x-4 pt-6 mt-6 border-t border-stone-100 dark:border-stone-800">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-1.5 text-xs font-semibold text-stone-700 dark:text-stone-300 hover:text-navy-700 dark:hover:text-navy-accent transition-colors"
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
                  className="inline-flex items-center space-x-1.5 text-xs font-semibold text-navy-700 dark:text-navy-accent hover:underline transition-colors ml-auto"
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

