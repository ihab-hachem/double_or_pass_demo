import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Double or Pass - Vault Edition',
  description: 'How far will you go? A thrilling gambling-style game.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
