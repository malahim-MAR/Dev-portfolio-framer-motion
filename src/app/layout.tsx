import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sardar Malahim — Developer',
  description: 'The tools I build with. The places you can find me. Sardar Malahim’s developer portfolio.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
