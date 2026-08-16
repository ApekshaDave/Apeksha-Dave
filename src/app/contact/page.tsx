import { Mail, Github, Linkedin, Twitter, MapPin } from 'lucide-react';

export const metadata = {
  title: 'Contact — Apeksha Dave',
  description: 'Get in touch with Apeksha Dave for AI research collaborations, startup inquiries, or community workshops.',
};

export default function ContactPage() {
  return (
    <div className="space-y-12 max-w-3xl mx-auto">
      {/* Header */}
      <div className="space-y-3 border-b border-[#E8E2D8] dark:border-[#2D2D2D] pb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-navy-700 dark:text-navy-accent font-sans">
          Get in Touch
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-stone-900 dark:text-stone-100">
          Let&apos;s Connect
        </h1>
        <p className="text-stone-600 dark:text-stone-300 text-base max-w-xl">
          Whether you&apos;re interested in AI product collaborations with Saolla AI Labs, 
          workshop invites, or cybersecurity discussions—I&apos;d love to connect.
        </p>
      </div>

      {/* Main Channels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Email Card */}
        <div className="p-6 rounded-2xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] space-y-4 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-navy-50 dark:bg-navy-900/40 flex items-center justify-center text-navy-700 dark:text-navy-accent">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
              Direct Email
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
              Best channel for formal requests and collaboration.
            </p>
          </div>
          <a
            href="mailto:contact@apekshadave.com"
            className="inline-block text-sm font-semibold text-navy-700 dark:text-navy-accent hover:underline pt-2"
          >
            contact@apekshadave.com
          </a>
        </div>

        {/* Location & Institution Base Card */}
        <div className="p-6 rounded-2xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] space-y-4 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-900/30 flex items-center justify-center text-amber-800 dark:text-amber-300">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
              Campus & Base
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
              BIT Mesra, Jaipur Campus & Global AI Jaipur Community.
            </p>
          </div>
          <span className="inline-block text-xs text-stone-600 dark:text-stone-300 pt-2">
            Jaipur, Rajasthan, India
          </span>
        </div>
      </div>

      {/* Social Networks List */}
      <section className="space-y-6 pt-4">
        <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100 border-b border-[#E8E2D8] dark:border-[#2D2D2D] pb-3">
          Social Profiles & Networks
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a
            href="https://github.com/ApekshaDave"
            target="_blank"
            rel="noreferrer"
            className="group p-4 rounded-xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] hover:border-navy-700 dark:hover:border-navy-accent transition-colors flex items-center space-x-3"
          >
            <Github className="w-5 h-5 text-stone-700 dark:text-stone-300 group-hover:text-navy-700 dark:group-hover:text-navy-accent transition-colors" />
            <div>
              <div className="font-serif font-bold text-sm text-stone-900 dark:text-stone-100">
                GitHub
              </div>
              <div className="text-[11px] text-stone-500">@ApekshaDave</div>
            </div>
          </a>

          <a
            href="https://www.linkedin.com/in/apeksha-dave-39a339240/"
            target="_blank"
            rel="noreferrer"
            className="group p-4 rounded-xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] hover:border-navy-700 dark:hover:border-navy-accent transition-colors flex items-center space-x-3"
          >
            <Linkedin className="w-5 h-5 text-stone-700 dark:text-stone-300 group-hover:text-navy-700 dark:group-hover:text-navy-accent transition-colors" />
            <div>
              <div className="font-serif font-bold text-sm text-stone-900 dark:text-stone-100">
                LinkedIn
              </div>
              <div className="text-[11px] text-stone-500">apeksha-dave</div>
            </div>
          </a>

          <a
            href="https://x.com/apekshadave4"
            target="_blank"
            rel="noreferrer"
            className="group p-4 rounded-xl bg-white dark:bg-[#222222] border border-[#E8E2D8] dark:border-[#2D2D2D] hover:border-navy-700 dark:hover:border-navy-accent transition-colors flex items-center space-x-3"
          >
            <Twitter className="w-5 h-5 text-stone-700 dark:text-stone-300 group-hover:text-navy-700 dark:group-hover:text-navy-accent transition-colors" />
            <div>
              <div className="font-serif font-bold text-sm text-stone-900 dark:text-stone-100">
                X / Twitter
              </div>
              <div className="text-[11px] text-stone-500">@apekshadave4</div>
            </div>
          </a>
        </div>
      </section>
    </div>
  );
}
