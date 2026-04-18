import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Photobooth Web',
  description: 'Template-based 4-shot photobooth with Next.js',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}