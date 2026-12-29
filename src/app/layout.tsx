import type { Metadata } from 'next';
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { FloatingSapling } from '@/components/FloatingSapling';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Apeksha's Developer Corner ♡",
  description:
    "2nd-year Bachelor's student in Artificial Intelligence & Data Science. Exploring Backend Development, AI/ML, and Software Engineering — always curious, always learning, always building.",
  keywords: [
    'Apeksha Dave',
    'Developer Corner',
    'Artificial Intelligence',
    'Data Science',
    'Backend Development',
    'Software Engineering',
  ],
  authors: [{ name: 'Apeksha Dave' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${outfit.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased relative bg-[#F8F5FF] dark:bg-[#14101D] text-[#2E2042] dark:text-[#F5F0FF]">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {/* Ambient pastel background glow matching reference without blur-3xl compositing */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 -z-10 ambient-pastel-bg"
          />

          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#5C3B88] focus:text-white dark:focus:bg-[#9B7CE3] dark:focus:text-[#14101D] focus:text-sm focus:font-semibold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#9B7CE3]"
          >
            Skip to main content
          </a>

          <Navbar />
          <FloatingSapling modelUrl="/models/sapling.glb" />
          <main
            id="main-content"
            tabIndex={-1}
            className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-6 md:py-10 focus:outline-none"
          >
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
