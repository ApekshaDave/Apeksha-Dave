'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from './ThemeToggle';
import { useEffect, useRef, useState } from 'react';
import { Menu, X, Home, BookOpen, Code2, Mail } from 'lucide-react';

const navItems = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'Blog', path: '/blog', icon: BookOpen },
  { name: 'Projects', path: '/projects', icon: Code2 },
  { name: 'Contact', path: '/about', icon: Mail },
];

function CatLogoIcon() {
  return (
    <svg
      viewBox="0 0 40 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-9 h-8 text-[#2E2042] dark:text-[#F5F0FF] transition-transform duration-300 group-hover:scale-105"
      aria-hidden="true"
    >
      {/* Cat head + ears */}
      <path
        d="M8 14L6 4L14.5 9.5C16.2 8.9 18.1 8.6 20 8.6C21.9 8.6 23.8 8.9 25.5 9.5L34 4L32 14C33.3 15.8 34 18 34 20.5C34 27.2 27.7 32 20 32C12.3 32 6 27.2 6 20.5C6 18 6.7 15.8 8 14Z"
        className="fill-white dark:fill-[#241B38] stroke-current"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Eyes */}
      <circle cx="15" cy="19.5" r="1.7" className="fill-current" />
      <circle cx="25" cy="19.5" r="1.7" className="fill-current" />
      {/* Nose & mouth */}
      <path
        d="M18.7 22.2C19.3 22.8 20.7 22.8 21.3 22.2M20 22.7V24.2M17.8 24.8C18.7 25.5 19.6 25.2 20 24.3C20.4 25.2 21.3 25.5 22.2 24.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Blush */}
      <ellipse cx="12.2" cy="22.3" rx="1.9" ry="1.1" className="fill-[#F3B7D3] opacity-80" />
      <ellipse cx="27.8" cy="22.3" rx="1.9" ry="1.1" className="fill-[#F3B7D3] opacity-80" />
      {/* Whiskers */}
      <path
        d="M3.5 19.5L8.2 20.3M3.2 22.8L8.2 22.4M36.5 19.5L31.8 20.3M36.8 22.8L31.8 22.4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    firstMobileLinkRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 backdrop-blur-md bg-[#F8F5FF]/80 dark:bg-[#14101D]/85 border-b border-[#ECE4FB]/70 dark:border-[#281F3A]/80 transition-all duration-300 ease-out"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between">
        {/* Brand / Logo */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="group flex items-center space-x-2.5 text-[#2E2042] dark:text-[#F5F0FF] transition-colors rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7CE3]"
        >
          <CatLogoIcon />
          <span className="font-display text-xl font-bold tracking-tight">
            Apeksha <span className="text-[#7D58C9] dark:text-[#C4B5FD] font-normal">♡</span>
          </span>
        </Link>

        {/* Desktop Pill Nav Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center space-x-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.path ||
              (item.path !== '/' && pathname.startsWith(item.path));
            return (
              <Link
                key={item.path}
                href={item.path}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7CE3] ${
                  isActive
                    ? 'bg-[#EAE0FA] dark:bg-[#2C2142] text-[#3B2659] dark:text-[#F3EEFF] font-semibold shadow-sm'
                    : 'text-[#4B3D60] dark:text-[#C5BADB] hover:bg-[#F1EAFF] dark:hover:bg-[#231B36] hover:text-[#2E2042] dark:hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 stroke-[1.9]" aria-hidden="true" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Theme Toggle + Mobile Menu */}
        <div className="flex items-center space-x-3">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full bg-[#EFE9FC] dark:bg-[#271F3A] text-[#4C3570] dark:text-[#D8C7FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7CE3]"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E9E0FA] dark:border-[#2E2442] bg-[#FAF8FF] dark:bg-[#191426] px-4 sm:px-8 py-4 space-y-2"
        >
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.path ||
              (item.path !== '/' && pathname.startsWith(item.path));
            return (
              <Link
                key={item.path}
                ref={index === 0 ? firstMobileLinkRef : undefined}
                href={item.path}
                onClick={() => setMobileMenuOpen(false)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center space-x-3 px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7CE3] ${
                  isActive
                    ? 'bg-[#EAE0FA] dark:bg-[#2C2142] text-[#3B2659] dark:text-[#F3EEFF] font-semibold shadow-sm'
                    : 'text-[#4B3D60] dark:text-[#C5BADB] hover:bg-[#F1EAFF] dark:hover:bg-[#231B36]'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
