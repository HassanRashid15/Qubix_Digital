'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import StaggeredMenu, { StaggeredMenuItem } from '@/components/StaggeredMenu';

const NAV_LOGO_LIGHT = '/qublix_light.png';
const NAV_LOGO_DARK = '/qublix_dark.png';

const navigation: StaggeredMenuItem[] = [
  { label: 'Home', ariaLabel: 'Navigate to Home page', link: '/' },
  { label: 'About', ariaLabel: 'Navigate to About page', link: '/about' },
  { label: 'Services', ariaLabel: 'Navigate to Services page', link: '/services' },
  { label: 'Portfolio', ariaLabel: 'Navigate to Portfolio page', link: '/portfolio' },
  { label: 'Team', ariaLabel: 'Navigate to Team page', link: '/team' },
  { label: 'Blog', ariaLabel: 'Navigate to Blog page', link: '/blog' },
  { label: 'Careers', ariaLabel: 'Navigate to Careers page', link: '/careers' },
];

const Navbar = () => {
  const pathname = usePathname();
  const currentPath = pathname ?? '';

  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <>
      {/* Desktop Navigation */}
      <header className="hidden md:block bg-background/80 backdrop-blur-lg border-b border-border">
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center group shrink-0">
              <Image
                src={NAV_LOGO_LIGHT}
                alt="Qubix Digital"
                width={180}
                height={40}
                className="h-10 w-auto object-contain dark:hidden"
                priority
              />
              <Image
                src={NAV_LOGO_DARK}
                alt="Qubix Digital"
                width={180}
                height={40}
                className="hidden h-10 w-auto object-contain dark:block"
                priority
              />
            </Link>

            <div className="flex items-center gap-8">
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.link}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    currentPath === item.link || (item.link !== '/' && currentPath.startsWith(item.link))
                      ? 'text-primary'
                      : 'text-muted-foreground'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="relative p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors w-9 h-9 flex items-center justify-center"
                aria-label="Toggle theme"
              >
                <Sun className="absolute w-5 h-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute w-5 h-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              </button>
              <Button asChild className="gradient-primary shadow-glow">
                <Link href="/contact">Get Started</Link>
              </Button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation with StaggeredMenu */}
      <div className="md:hidden fixed top-0 left-0 w-full z-[9999]">
        <StaggeredMenu
          items={navigation}
          position="right"
          colors={['#FF7B17', '#FE4740']}
          isFixed={true}
          displaySocials={false}
          displayItemNumbering={true}
          accentColor="#FE4740"
          changeMenuColorOnOpen={false}
          closeOnClickAway={true}
          logoUrl={NAV_LOGO_LIGHT}
          logoUrlDark={NAV_LOGO_DARK}
        />
      </div>
    </>
  );
};

export default Navbar;
