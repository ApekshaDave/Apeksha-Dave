import Link from 'next/link';
import { Github, Linkedin, Twitter, Mail, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[#E9E0FA] dark:border-[#2E2442] bg-white/40 dark:bg-[#191426]/60 backdrop-blur-sm py-10 transition-colors">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-[#5F5472] dark:text-[#B6ABD0]">
        <div className="text-center md:text-left">
          <p className="font-display text-base font-bold text-[#2E2042] dark:text-[#F5F0FF] flex items-center justify-center md:justify-start gap-1.5">
            <span>Apeksha&apos;s Developer Corner</span>
            <Heart className="w-3.5 h-3.5 text-[#9B7CE3] fill-[#9B7CE3]" />
          </p>
          <p className="text-xs text-[#706385] dark:text-[#9E91BA] mt-1">
            Co-Founder at Saola AI Labs LLP • AI & Data Science @ BIT Mesra
          </p>
        </div>

        <div className="flex items-center gap-5 text-xs font-medium">
          <Link href="/blog" className="hover:text-[#5C3B88] dark:hover:text-[#C4B5FD] transition-colors">
            Blog
          </Link>
          <Link href="/projects" className="hover:text-[#5C3B88] dark:hover:text-[#C4B5FD] transition-colors">
            Projects
          </Link>
          <Link href="/about" className="hover:text-[#5C3B88] dark:hover:text-[#C4B5FD] transition-colors">
            About
          </Link>
          <Link href="/updates" className="hover:text-[#5C3B88] dark:hover:text-[#C4B5FD] transition-colors">
            Updates
          </Link>
          <Link href="/contact" className="hover:text-[#5C3B88] dark:hover:text-[#C4B5FD] transition-colors">
            Contact
          </Link>
        </div>

        <div className="flex items-center space-x-3">
          <a
            href="https://github.com/ApekshaDave"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full bg-[#EFE9FC] dark:bg-[#271F3A] flex items-center justify-center text-[#4C3570] dark:text-[#D8C7FC] hover:bg-[#5C3B88] hover:text-white dark:hover:bg-[#9B7CE3] dark:hover:text-[#14101D] transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/apeksha-dave-39a339240/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full bg-[#EFE9FC] dark:bg-[#271F3A] flex items-center justify-center text-[#4C3570] dark:text-[#D8C7FC] hover:bg-[#5C3B88] hover:text-white dark:hover:bg-[#9B7CE3] dark:hover:text-[#14101D] transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="https://x.com/apekshadave4"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full bg-[#EFE9FC] dark:bg-[#271F3A] flex items-center justify-center text-[#4C3570] dark:text-[#D8C7FC] hover:bg-[#5C3B88] hover:text-white dark:hover:bg-[#9B7CE3] dark:hover:text-[#14101D] transition-colors"
            aria-label="X (Twitter)"
          >
            <Twitter className="w-4 h-4" />
          </a>
          <a
            href="mailto:Apekshadave22@gmail.com"
            className="w-9 h-9 rounded-full bg-[#EFE9FC] dark:bg-[#271F3A] flex items-center justify-center text-[#4C3570] dark:text-[#D8C7FC] hover:bg-[#5C3B88] hover:text-white dark:hover:bg-[#9B7CE3] dark:hover:text-[#14101D] transition-colors"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-5 sm:px-8 mt-6 pt-5 border-t border-[#ECE3FB]/60 dark:border-[#281F3A]/60 text-center text-xs text-[#7D6E96] dark:text-[#8E80AE]">
        © {new Date().getFullYear()} Apeksha Dave • Crafted with caffeine, code & ♡
      </div>
    </footer>
  );
}
