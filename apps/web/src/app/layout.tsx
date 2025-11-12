import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { Navigation } from '@/components/navigation';

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
});
const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
});

export const metadata: Metadata = {
  title: 'Ledger Command Center',
  description:
    'Relational environments for tasks, inventory, meals, and outsourcing-ready workflows.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-slate-950 text-slate-100 antialiased`}
      >
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.08),_transparent_55%)]">
          <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-10">
            <header className="pb-10">
              <p className="text-xs uppercase tracking-[0.4em] text-cyan-300/70">
                Environment-first Lens Platform
              </p>
              <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">
                Ledger Control Surface
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">
                Every capture, list, and approval is anchored to an environment. Decide what
                gets automated, queued, or outsourced without leaving this console.
              </p>
              <div className="mt-6">
                <Navigation />
              </div>
            </header>
            <main className="flex-1 pb-10">{children}</main>
            <footer className="border-t border-white/5 pt-6 text-xs text-slate-500">
              Version everything · Policy before write · Append-only audit lanes
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
