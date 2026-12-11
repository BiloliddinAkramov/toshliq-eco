import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ToshloqEko.uz - Maktablarning ekologik faoliyati',
  description: 'Toshliq tumanining maktablarining ekologik faoliyatini reytinglash platformasi',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz">
      <body className="bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}
