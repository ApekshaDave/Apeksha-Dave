'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from './ThemeToggle';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Blog', path: '/blog' },
  { name: 'Updates', path: '/updates' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#FAF7F2]/85 dark:bg-[#1A1A1A]/85 border-b border-[#E8E2D8] dark:border-[#2D2D2D] transition-colors duration-200">
      <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand / Logo */}
        <Link 
          href="/" 
          className="group flex items-baseline space-x-2 text-stone-900 dark:text-stone-100 hover:text-navy-700 dark:hover:text-navy-accent transition-colors"
        >
          <span className="font-serif text-xl font-bold tracking-tight">Apeksha Dave</span>
          <span className="text-xs text-stone-500 dark:text-stone-400 font-sans tracking-wide uppercase font-medium group-hover:text-navy-700 dark:group-hover:text-navy-accent hidden sm:inline">
            / AI & Startups
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-7">
          {navItems.map((item) => {
            const isActive = pathname === item.path || (item.path !== '/' && pathname.startsWith(item.path));
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`text-sm font-medium transition-colors relative py-1 ${
                  isActive
                    ? 'text-navy-700 dark:text-navy-accent font-semibold'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
                }`}
              >
                {item.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-navy-700 dark:bg-navy-accent rounded-full" />
                )}
              </Link>
            );
          })}
          <div className="pl-2 border-l border-stone-300 dark:border-stone-700">
            <ThemeToggle />
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex items-center space-x-3 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-stone-200 dark:border-stone-800 bg-[#FAF7F2] dark:bg-[#1A1A1A] px-6 py-4 space-y-3">
          {navItems.map((item) => {
            const isActive = pathname === item.path || (item.path !== '/' && pathname.startsWith(item.path));
            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block text-base py-1 ${
                  isActive
                    ? 'text-navy-700 dark:text-navy-accent font-semibold'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
