import Menu from '../menu';
import Image from 'next/image';
import Link from 'next/link';
import ThemeToggle from '../theme-toggle';

const Header = () => (
  <header className="fixed top-0 z-50 h-24 w-full bg-white/90 backdrop-blur-md flex items-center justify-between">
    <div className="container col-span-12 flex w-full items-center justify-between py-8">
      <Link href="/" className="z-50 shrink-0" aria-label="Home">
        <Image
          src="/images/logo-dark.svg"
          alt="Aida Vioque logo"
          width={112}
          height={40}
          priority
          className="h-auto w-[112px] dark:hidden"
        />
        <Image
          src="/images/logo-white.svg"
          alt="Aida Vioque logo"
          width={112}
          height={40}
          priority
          className="hidden h-auto w-[112px] dark:block"
        />
      </Link>
      <div className="z-50 flex items-center gap-4 sm:gap-5">
        <ThemeToggle />
        <Menu />
      </div>
    </div>
  </header>
);

export default Header;
