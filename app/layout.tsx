import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import { MainNav } from '@/components/main-nav';
import { SiteFooter } from "@/components/site-footer";

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'FreelanceHub - Connecting Freelancers and Employers',
  description: 'An online platform connecting freelancers and employers for project collaboration',
  icons: {
    icon: '/images/favicon.png',
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="relative flex min-h-screen flex-col">
            <MainNav />
            <main className="flex-1">
              {children}
            </main>
          </div>
          <SiteFooter />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}