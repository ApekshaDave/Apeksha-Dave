import Link from 'next/link';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[#E8E2D8] dark:border-[#2D2D2D] py-12 transition-colors">
      <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0 text-sm text-stone-600 dark:text-stone-400">
        <div>
          <p className="font-serif text-base font-semibold text-stone-900 dark:text-stone-200">
            Apeksha Dave
          </p>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
            Co-Founder at Saolla AI Labs • AI & Data Science @ BIT Mesra
          </p>
        </div>

        <div className="flex items-center space-x-6">
          <a
            href="https://github.com/ApekshaDave"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-navy-700 dark:hover:text-navy-accent transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/apeksha-dave-39a339240/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-navy-700 dark:hover:text-navy-accent transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="https://x.com/apekshadave4"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-navy-700 dark:hover:text-navy-accent transition-colors"
            aria-label="X (Twitter)"
          >
            <Twitter className="w-4 h-4" />
          </a>
          <a
            href="mailto:contact@apekshadave.com"
            className="hover:text-navy-700 dark:hover:text-navy-accent transition-colors"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        <div className="text-xs text-stone-500 dark:text-stone-400">
          © {new Date().getFullYear()} Apeksha Dave. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
