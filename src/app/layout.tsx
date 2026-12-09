import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { LiquidEntrance } from '@/components/LiquidEntrance';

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
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased relative bg-[#F8F5FF] dark:bg-[#14101D] text-[#2E2042] dark:text-[#F5F0FF]">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <LiquidEntrance />
          {/* Ambient pastel background blobs matching reference */}
          <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
            <div className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-gradient-to-br from-[#EDE2FF] via-[#F7ECFF] to-transparent dark:from-[#2B1E45]/60 dark:via-[#221738]/30 blur-3xl opacity-80" />
            <div className="absolute -top-24 -right-24 w-[580px] h-[580px] rounded-full bg-gradient-to-bl from-[#E9DCFF] via-[#FFEBF4] to-transparent dark:from-[#301E4D]/60 dark:via-[#2B1B3D]/30 blur-3xl opacity-75" />
            <div className="absolute -bottom-36 left-1/3 w-[640px] h-[420px] rounded-full bg-gradient-to-tr from-[#EFE7FF] via-[#FDF2F8] to-transparent dark:from-[#241A3B]/50 dark:via-[#1D1530]/30 blur-3xl opacity-75" />
          </div>

          <Navbar />
          <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-6 md:py-10">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
