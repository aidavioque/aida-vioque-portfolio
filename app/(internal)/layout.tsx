import 'styles/globals.css';
import Header from '#/components/header';
import { syne } from '../../public/fonts';
import { Inter } from '../../public/fonts';
import Cursor from '#/components/cursor';
import ScrollReveal from '#/components/scroll-reveal';

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="!scroll-smooth" suppressHydrationWarning>
      <body
        className={`${syne.variable} ${Inter.variable} relative font-sans font-normal text-gray-900`}
      >
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=new URLSearchParams(location.search).get('theme');var t=p||localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`,
          }}
        />
        <Header />
        <main>{children}</main>
        <ScrollReveal />
        <Cursor />
      </body>
    </html>
  );
}
