import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Amazônia Banco - Digital Banking for the Future',
  description: 'Complete digital bank with no abusive fees. Open your free account today.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
