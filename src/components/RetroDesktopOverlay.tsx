'use client';

import { useEffect, useState } from 'react';
import { projectsData } from '@/lib/projects';

type DesktopTab = 'projects' | 'about' | 'blog' | 'contact';

export interface ScreenRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface RetroDesktopOverlayProps {
  open: boolean;
  variant: 'white' | 'dark';
  screenRect: ScreenRect | null;
  onClose: () => void;
}

const journeyTracks = [
  {
    step: '01 · Exploring Behind the Scenes',
    title: 'Backend Development',
    description:
      'Building APIs, server-side logic, and understanding how backend systems and databases work under the hood.',
    stack: ['FastAPI', 'Next.js', 'Node.js', 'PostgreSQL'],
  },
  {
    step: '02 · Core Focus',
    title: 'Artificial Intelligence & Machine Learning',
    description:
      'Exploring AI/ML concepts, experimenting with models, and connecting theory from my AI & DS degree with real code.',
    stack: ['Python', 'AI / ML'],
  },
  {
    step: '03 · Daily Practice',
    title: 'Experiments & Practice Code',
    description:
      'Sharing practice code, problem solving, and everything I build along my software engineering learning journey.',
    stack: ['C', 'Python', 'TypeScript'],
  },
];

export function RetroDesktopOverlay({
  open,
  variant,
  screenRect,
  onClose,
}: RetroDesktopOverlayProps) {
  const [tab, setTab] = useState<DesktopTab>('projects');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!open) {
      setSelectedProjectId(null);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedProjectId) {
          setSelectedProjectId(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, selectedProjectId]);

  const selectedProject = projectsData.find((p) => p.id === selectedProjectId) ?? null;

  if (!open) return null;

  const isDarkScreen = variant === 'dark';

  const screenStyle = isDarkScreen
    ? 'bg-[#120D1E] text-[#F2EBFF] shadow-[inset_0_0_28px_rgba(0,0,0,0.68),0_0_32px_rgba(155,124,227,0.28)]'
    : 'bg-[#FAF5FF] text-[#2E2042] shadow-[inset_0_0_22px_rgba(92,59,136,0.16),0_0_28px_rgba(184,156,248,0.3)]';
  const barClass = isDarkScreen
    ? 'bg-[#201635]/95 border-[#433366] text-[#E6DCFC]'
    : 'bg-[#ECE2FC]/95 border-[#D3C0F2] text-[#3F295E]';
  const cardClass = isDarkScreen
    ? 'bg-[#1C1430]/95 border-[#3A2B5B]'
    : 'bg-white/95 border-[#E5DAF8]';
  const mutedClass = isDarkScreen ? 'text-[#B9A7D6]' : 'text-[#665580]';
  const chipClass = isDarkScreen
    ? 'bg-[#2F214E] text-[#E8DFFE] border-[#4F3B7A]'
    : 'bg-[#F1E9FC] text-[#53367B] border-[#DECFF5]';
  const tabActive = isDarkScreen
    ? 'text-white border-b-2 border-[#C4B5FD]'
    : 'text-[#3F2466] border-b-2 border-[#7D58C9]';

  // On desktop/tablet, project the UI inside the exact 3D monitor glass rectangle.
  // On narrow mobile screens, use a crisp full-width inset CRT screen so text stays readable.
  const useProjected =
    !isMobile && screenRect && screenRect.width >= 180 && screenRect.height >= 140;
  const clampedStyle = useProjected
    ? {
        left: `${Math.round(screenRect.left)}px`,
        top: `${Math.round(screenRect.top)}px`,
        width: `${Math.round(screenRect.width)}px`,
        height: `${Math.round(screenRect.height)}px`,
      }
    : undefined;

  return (
    <div
      onClick={onClose}
      className={`pointer-events-auto absolute inset-0 z-50 ${
        useProjected ? '' : 'flex items-center justify-center p-3 pb-24 sm:p-10'
      }`}
    >
      <div
        role="region"
        aria-label={isDarkScreen ? 'Dark Monitor Screen' : 'White Monitor Screen'}
        onClick={(e) => e.stopPropagation()}
        style={clampedStyle}
        className={`pointer-events-auto animate-crtPowerOn relative rounded-none overflow-hidden flex flex-col font-mono ${screenStyle} ${
          useProjected ? 'absolute' : 'w-full max-w-[520px] h-full max-h-[680px] sm:w-[min(86%,520px)] sm:h-[min(60vh,400px)]'
        }`}
      >
        {/* Subtle CRT Scanline Sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 opacity-[0.06]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.45) 3px)',
          }}
        />
        {/* Faint Diagonal Glass Reflection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30"
          style={{
            background:
              'linear-gradient(125deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.03) 28%, transparent 50%)',
          }}
        />

        {/* Minimal Monitor Status Bar */}
        <div
          className={`relative z-20 px-3 py-1.5 border-b flex items-center justify-between gap-2 flex-shrink-0 ${barClass}`}
        >
          <div className="flex items-center gap-3 text-[10px] sm:text-[11px] font-bold">
            {(
              [
                { id: 'projects', label: 'Projects' },
                { id: 'about', label: 'About' },
                { id: 'blog', label: 'Blog' },
                { id: 'contact', label: 'Contact' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  if (item.id !== 'projects') setSelectedProjectId(null);
                }}
                className={`pb-0.5 transition-opacity ${
                  tab === item.id ? tabActive : 'opacity-65 hover:opacity-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Step back from monitor"
            className="text-[10px] font-bold opacity-80 hover:opacity-100 transition-opacity whitespace-nowrap"
          >
            ← Back
          </button>
        </div>

        {/* Scrollable On-Screen Content */}
        <div className="relative z-10 flex-1 p-3 sm:p-4 overflow-y-auto space-y-3">
          {tab === 'projects' && selectedProject && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(null)}
                  className="text-[10px] font-bold hover:underline"
                >
                  ← All Projects
                </button>
                <span className={`text-[9px] px-1.5 py-0.5 rounded-none border font-bold uppercase tracking-wide ${chipClass}`}>
                  {selectedProject.category}
                </span>
              </div>

              <div className={`rounded-none border p-3.5 space-y-2.5 ${cardClass}`}>
                <div className="space-y-1">
                  {selectedProject.subtitle && (
                    <p className={`text-[9px] font-semibold ${mutedClass}`}>
                      {selectedProject.subtitle}
                    </p>
                  )}
                  <h2 className="text-xs sm:text-[13px] font-bold leading-snug">
                    {selectedProject.title}
                  </h2>
                </div>

                <p className={`text-[10px] sm:text-[10.5px] leading-relaxed ${mutedClass}`}>
                  {selectedProject.description}
                </p>

                {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    <p className="text-[9.5px] font-bold uppercase tracking-wider">
                      Key Highlights
                    </p>
                    <ul className="space-y-1.5">
                      {selectedProject.highlights.map((item) => (
                        <li
                          key={item}
                          className={`flex items-start gap-1.5 text-[9.5px] leading-relaxed ${mutedClass}`}
                        >
                          <span className="flex-shrink-0 opacity-85">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="space-y-1.5 pt-1">
                  <p className="text-[9.5px] font-bold uppercase tracking-wider">Tech Stack</p>
                  <div className="flex flex-wrap gap-1">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className={`text-[9px] px-1.5 py-0.5 rounded-none border ${chipClass}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {(selectedProject.githubUrl || selectedProject.demoUrl) && (
                  <div className="flex flex-wrap gap-2 pt-1.5">
                    {selectedProject.demoUrl && (
                      <a
                        href={selectedProject.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`px-2.5 py-1 rounded-none border text-[10px] font-bold hover:opacity-85 ${chipClass}`}
                      >
                        Live Demo ↗
                      </a>
                    )}
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`px-2.5 py-1 rounded-none border text-[10px] font-bold hover:opacity-85 ${chipClass}`}
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === 'projects' && !selectedProject && (
            <>
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-bold tracking-wide">
                    &gt; projects_explorer.exe
                  </p>
                </div>
                <p className={`text-[10px] leading-relaxed ${mutedClass}`}>
                  Click any project below to inspect what I built, highlights, and tech stack. Always curious, always learning, always building. ✨
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <p className="text-[10px] font-bold uppercase tracking-wider">Featured Projects</p>
                <span className={`text-[9px] ${mutedClass}`}>{projectsData.length} builds</span>
              </div>

              {projectsData.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProjectId(project.id)}
                  className={`w-full text-left rounded-none border p-3 space-y-1.5 transition-opacity hover:opacity-90 ${cardClass}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-none border font-bold uppercase tracking-wide flex-shrink-0 ${chipClass}`}>
                      {project.category}
                    </span>
                    <span className="text-[9.5px] font-bold">Open →</span>
                  </div>
                  <h3 className="text-[11px] font-bold leading-snug">{project.title}</h3>
                  <p className={`text-[9.5px] leading-relaxed ${mutedClass}`}>
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1 pt-0.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className={`text-[8.5px] px-1.5 py-0.5 rounded-none border ${chipClass}`}
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className={`text-[8.5px] px-1 py-0.5 ${mutedClass}`}>
                        +{project.techStack.length - 4} more
                      </span>
                    )}
                  </div>
                </button>
              ))}

              {/* Engineering Journey Log Callout */}
              <div className={`rounded-none border p-3 space-y-1.5 ${cardClass}`}>
                <p className={`text-[9px] font-bold uppercase tracking-wider ${mutedClass}`}>
                  Engineering Journey Log
                </p>
                <h3 className="text-[11px] font-bold">
                  Following Along as I Build &amp; Learn ♡
                </h3>
                <p className={`text-[9.5px] leading-relaxed ${mutedClass}`}>
                  I&apos;m actively maintaining an Engineering Journey Log on GitHub where I document my projects, experiments, practice code, and everything I&apos;m learning across Backend Development, AI/ML, and Software Engineering.
                </p>
                <a
                  href="https://github.com/ApekshaDave"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block text-[10px] font-bold hover:underline pt-0.5"
                >
                  Check Out My GitHub ↗
                </a>
              </div>

              {/* Building Tracks */}
              <div className="space-y-2 pt-1">
                <p className="text-[10px] font-bold uppercase tracking-wider">
                  What I&apos;m Building &amp; Exploring
                </p>
                {journeyTracks.map((track) => (
                  <div
                    key={track.title}
                    className={`rounded-none border p-2.5 space-y-1.5 ${cardClass}`}
                  >
                    <p className={`text-[9px] font-bold uppercase tracking-wide ${mutedClass}`}>
                      {track.step}
                    </p>
                    <h4 className="text-[10.5px] font-bold">{track.title}</h4>
                    <p className={`text-[9.5px] leading-relaxed ${mutedClass}`}>
                      {track.description}
                    </p>
                    <div className="flex flex-wrap gap-1 pt-0.5">
                      {track.stack.map((tech) => (
                        <span
                          key={tech}
                          className={`text-[8.5px] px-1.5 py-0.5 rounded-none border ${chipClass}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'about' && (
            <div className="space-y-2.5">
              <p className="text-[11px] font-bold tracking-wide">&gt; about_me.txt</p>
              <div className={`rounded-none border p-3.5 space-y-2 ${cardClass}`}>
                <h2 className="text-xs sm:text-sm font-bold">Hey, I&apos;m Apeksha! ♡</h2>
                <p className={`text-[10px] sm:text-[11px] leading-relaxed ${mutedClass}`}>
                  2nd-year Bachelor&apos;s student in Artificial Intelligence &amp; Data Science — building full-stack web apps, backend APIs, and practical AI/ML tools from the ground up.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[10px] pt-1">
                  <p>
                    <strong>Languages:</strong>{' '}
                    <span className={mutedClass}>C, Python, TypeScript</span>
                  </p>
                  <p>
                    <strong>Frontend:</strong>{' '}
                    <span className={mutedClass}>React, Tailwind CSS</span>
                  </p>
                  <p>
                    <strong>Backend:</strong>{' '}
                    <span className={mutedClass}>FastAPI, Next.js, Node.js</span>
                  </p>
                  <p>
                    <strong>Database:</strong>{' '}
                    <span className={mutedClass}>PostgreSQL</span>
                  </p>
                </div>
                <p className="text-[10px] font-bold pt-0.5">
                  Always curious, always learning, always building. ✨
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTab('blog')}
                className={`inline-block text-[10px] font-bold hover:underline ${mutedClass}`}
              >
                Open Blog →
              </button>
            </div>
          )}

          {tab === 'blog' && (
            <div className="space-y-2.5">
              <p className="text-[11px] font-bold tracking-wide">&gt; blog_posts/</p>
              <div className={`rounded-none border p-3.5 space-y-2 ${cardClass}`}>
                <span className={`inline-block text-[9px] px-1.5 py-0.5 rounded-none border font-bold uppercase tracking-wide ${chipClass}`}>
                  Coming Soon
                </span>
                <h2 className="text-xs sm:text-sm font-bold">
                  A New Blog Post Every Month ♡
                </h2>
                <p className={`text-[10px] sm:text-[10.5px] leading-relaxed ${mutedClass}`}>
                  I&apos;m writing notes on Software Engineering, Backend Development, AI &amp; Machine Learning, and things I learn along the way. First post drops soon!
                </p>
                <p className={`text-[9.5px] font-semibold pt-0.5 ${mutedClass}`}>
                  Status: drafting month #1... ✨
                </p>
              </div>
            </div>
          )}

          {tab === 'contact' && (
            <div className="space-y-2.5">
              <p className="text-[11px] font-bold tracking-wide">&gt; contact.sh</p>
              <div className={`rounded-none border p-3.5 space-y-2.5 ${cardClass}`}>
                <p className={`text-[10px] sm:text-[11px] leading-relaxed ${mutedClass}`}>
                  Reach out for Software Engineering, Backend, or AI/ML collaborations!
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href="mailto:Apekshadave22@gmail.com"
                    className={`px-2.5 py-1.5 rounded-none border text-[10px] font-bold hover:opacity-85 ${chipClass}`}
                  >
                    Apekshadave22@gmail.com
                  </a>
                  <a
                    href="https://github.com/ApekshaDave"
                    target="_blank"
                    rel="noreferrer"
                    className={`px-2.5 py-1.5 rounded-none border text-[10px] font-bold hover:opacity-85 ${chipClass}`}
                  >
                    GitHub ↗
                  </a>
                  <a
                    href="https://www.linkedin.com/in/apeksha-dave-39a339240"
                    target="_blank"
                    rel="noreferrer"
                    className={`px-2.5 py-1.5 rounded-none border text-[10px] font-bold hover:opacity-85 ${chipClass}`}
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Small Anya mascot pinned in bottom-right corner of the monitor */}
        <img
          src="/images/profile-anya.jpg"
          alt="Anya"
          className="pointer-events-none absolute bottom-2 right-2 z-30 w-9 h-9 object-cover border border-white/80 shadow-md"
        />
      </div>
    </div>
  );
}
