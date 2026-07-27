
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Brayan Salgado | Terminal',
  description:
    'Brayan Salgado - Technical Leader · Backend & Platform Developer',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
