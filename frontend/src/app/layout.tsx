import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from "./components/Navbar";

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Fairway | Impactful Golf',
  description: 'Subscribe, track your golf scores, win draws, and support charities.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-zinc-950 text-zinc-50 min-h-screen flex flex-col selection:bg-emerald-500/30 selection:text-emerald-200`}>
        <header className="sticky top-0 z-50 border-b border-white/5 bg-zinc-950/80 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-emerald-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <span className="text-xl font-semibold tracking-tight text-white">Fairway</span>
            </div>
            <Navbar/>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-white/5 py-12">
          <div className="mx-auto max-w-7xl px-6 text-center text-sm text-zinc-500">
            © {new Date().getFullYear()} Fairway. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}