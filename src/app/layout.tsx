import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Clínica Essencial | Endocrinologia, Gastroenterologia e Proctologia',
  description: 'Atendimento médico especializado e exames de alta precisão em Vitória da Conquista - BA.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={outfit.variable}>
      <body className={outfit.className}>{children}</body>
    </html>
  );
}