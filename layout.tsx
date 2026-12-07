import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DSA Forge — Pattern Mastery Lab',
  description: 'A deliberate-practice DSA command center with visualizers and Python/Java solutions.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
