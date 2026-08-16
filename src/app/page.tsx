import Link from 'next/link';
import Image from 'next/image';
import { getAllPosts } from '@/lib/blog';
import { updatesData } from '@/lib/updates';
import { projectsData } from '@/lib/projects';
import { ArrowRight, Sparkles, Calendar, Rocket, ShieldCheck, Stethoscope, Compass } from 'lucide-react';

export default function HomePage() {
  const posts = getAllPosts();
  const recentPosts = posts.slice(0, 3);
  const recentUpdates = updatesData.slice(0, 3);
  const featuredProjects = projectsData.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="space-y-20">
      {/* Editorial Hero Section */}
      <section className="pt-4 pb-8 border-b border-[#E8E2D8] dark:border-[#2D2D2D]">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10">
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium bg-[#F0EAE1] dark:bg-[#2A2A2A] text-navy-700 dark:text-navy-accent border border-[#E5DCB] dark:border-[#383838]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Co-Founder @ Saolla AI Labs • BIT Mesra</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-stone-900 dark:text-stone-100 leading-[1.12]">
              Building AI Systems That Solve Real Problems.
            </h1>

            <p className="text-lg text-stone-600 dark:text-stone-300 leading-relaxed font-sans max-w-2xl">
              Hi, I&apos;m <strong className="text-stone-900 dark:text-stone-100 font-semibold">Apeksha Dave</strong>. 
              I&apos;m a second-year AI & Data Science student at BIT Mesra and Co-Founder of Saolla AI Labs, 
              where I build practical AI products — spanning healthcare, travel tech, and cybersecurity.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/about"
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-navy-700 hover:bg-navy-800 dark:bg-navy-accent dark:hover:bg-blue-600 text-white dark:text-stone-950 text-sm font-medium transition-all shadow-sm"
              >
                <span>Read Full Bio & Experience</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl border border-[#E8E2D8] dark:border-[#333333] hover:border-navy-700 dark:hover:border-navy-accent text-stone-800 dark:text-stone-200 text-sm font-medium transition-colors"
              >
                <span>Explore Projects</span>
              </Link>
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

      {/* Featured Projects Grid */}
      <section className="space-y-8">
        <div className="flex items-end justify-between border-b border-[#E8E2D8] dark:border-[#2D2D2D] pb-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 font-sans">
              Saolla AI Labs & Ventures
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100 mt-1">
              Featured AI Products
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <div
              key={project.id}
              className="group p-6 rounded-2xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] hover:border-stone-400 dark:hover:border-stone-600 transition-all shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-navy-50 text-navy-700 dark:bg-navy-900/60 dark:text-navy-accent border border-navy-100 dark:border-navy-800">
                  {project.category}
                </span>

                <h3 className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100 group-hover:text-navy-700 dark:group-hover:text-navy-accent transition-colors">
                  {project.title}
                </h3>

                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1 pt-4 border-t border-stone-100 dark:border-stone-800 mt-4">
                {project.techStack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Blog Teaser / Empty State Placeholder */}
      <section className="space-y-8">
        <div className="flex items-end justify-between border-b border-[#E8E2D8] dark:border-[#2D2D2D] pb-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 font-sans">
              Essays & Writing
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100 mt-1">
              Latest Posts
            </h2>
          </div>
          <Link
            href="/blog"
            className="group inline-flex items-center space-x-1.5 text-sm font-medium text-navy-700 dark:text-navy-accent hover:underline"
          >
            <span>Visit blog</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {recentPosts.length > 0 ? (
          <div className="grid gap-6">
            {recentPosts.map((post) => (
              <article
                key={post.slug}
                className="p-6 rounded-2xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D]"
              >
                <h3 className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="text-xs text-stone-500 mt-1">{post.excerpt}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="p-10 text-center rounded-2xl bg-white dark:bg-[#222222] border border-dashed border-stone-300 dark:border-stone-700 space-y-2">
            <p className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
              Articles Coming Soon
            </p>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              I am currently preparing new deep-dives on AI system design, Groq LLMs, and cybersecurity agents. Stay tuned!
            </p>
          </div>
        )}
      </section>

      {/* Activity Timeline Teaser */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-[#E8E2D8] dark:border-[#2D2D2D] pb-3">
          <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-navy-700 dark:text-navy-accent" />
            <span>Recent Activity Log</span>
          </h2>
          <Link
            href="/updates"
            className="text-xs font-medium text-navy-700 dark:text-navy-accent hover:underline"
          >
            See full timeline
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recentUpdates.slice(0, 2).map((item) => (
            <div
              key={item.id}
              className="p-5 rounded-xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-stone-500 dark:text-stone-400 uppercase">
                  {item.displayDate}
                </span>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-blue-100 text-blue-900 dark:bg-blue-900/40 dark:text-blue-300">
                  {item.type}
                </span>
              </div>
              <h4 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100">
                {item.title}
              </h4>
              <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
