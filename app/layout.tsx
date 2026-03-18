import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Live Auction Terminal',
  description: 'High-Frequency Real-Time Bidding Platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-terminal-bg text-terminal-text">
        <main className="min-h-screen">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
