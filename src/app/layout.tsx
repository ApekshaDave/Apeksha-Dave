import type { Metadata } from 'next';
import { Inter, Fraunces } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Apeksha Dave — AI/ML Student & Startup Co-Founder',
  description:
    'Personal blog, portfolio, and research updates of Apeksha Dave. Exploring artificial intelligence, machine learning, and startup ventures.',
  keywords: ['Apeksha Dave', 'AI', 'Machine Learning', 'Startup Co-founder', 'Blog', 'Portfolio', 'Research'],
  authors: [{ name: 'Apeksha Dave' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${fraunces.variable}`}>
      <body className="min-h-screen flex flex-col antialiased selection:bg-navy-700 selection:text-white dark:selection:bg-navy-accent dark:selection:text-stone-900">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <Navbar />
          <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-10 md:py-16">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
