import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'GlobeTrotter',
  description: 'Plan multi-city trips, discover activities, and track travel budgets.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
