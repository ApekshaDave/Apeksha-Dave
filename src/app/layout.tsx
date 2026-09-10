import type { Metadata } from 'next';
import { Inter, Fraunces } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Chatbot } from '@/components/Chatbot';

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
  title: 'Apeksha Dave — AI & Data Science Student & Startup Co-Founder',
  description:
    'Personal portfolio of Apeksha Dave. Co-Founder at Saola AI Labs LLP and AI & Data Science student at BIT Mesra.',
  keywords: ['Apeksha Dave', 'AI', 'Machine Learning', 'Saola AI Labs', 'Dr. Owl', 'HackDecoded', 'Agent 8', 'Portfolio'],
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
          <Chatbot />
        </ThemeProvider>
      </body>
    </html>
  );
}
