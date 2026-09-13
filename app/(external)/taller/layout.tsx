export { metadata } from './metadata';
import 'styles/globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-inter',
});

export default async function TallerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`bg-[#080b12] font-sans ${inter.variable}`}>
        {/* The portfolio hides the native cursor globally; bring it back here. */}
        <style>{`* { cursor: auto !important; }`}</style>
        <main>{children}</main>
      </body>
    </html>
  );
}
