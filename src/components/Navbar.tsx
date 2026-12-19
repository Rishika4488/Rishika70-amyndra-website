import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowUpRight, Menu, X} from 'lucide-react';
import type {PageRoute} from '../data/amyndraData';
import {BrandLogo} from './BrandLogo';

interface NavbarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: {page: PageRoute; label: string}[] = [
  {page: 'home', label: 'Home'},
  {page: 'research', label: 'Research'},
  {page: 'dasc', label: 'DASC'},
  {page: 'blog', label: 'Blog'},
  {page: 'about', label: 'About'},
];

export function Navbar({activePage, onNavigate}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNav = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-nav backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6">
        {/* Zone 1: Official Amyndra Labs Logo */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          aria-label="Amyndra Labs Home"
          className="inline-flex shrink-0 items-center gap-3 text-left transition-opacity duration-150 hover:opacity-85"
        >
          <BrandLogo brand="amyndra" className="h-9 w-auto" />
        </button>

        {/* Zone 2: Clean single-line navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNav(item.page)}
                className={`relative py-1 font-mono text-xs font-semibold uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-150 ${
                  isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{type: 'spring', stiffness: 460, damping: 36}}
                    className="absolute inset-x-0 -bottom-1 h-[2px] bg-ink"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Contact CTA + Mobile trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className={`hidden items-center gap-1.5 border px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-150 md:inline-flex ${
              activePage === 'contact'
                ? 'border-ink bg-cta text-cta-ink'
                : 'border-line-strong bg-transparent text-ink hover:border-ink hover:bg-cta hover:text-cta-ink'
            }`}
          >
            Contact
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center border border-line-strong text-ink transition-colors hover:border-ink md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.16}}
            className="border-t border-line bg-page px-6 py-6 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => handleNav(item.page)}
                  className={`border-b border-line py-3.5 text-left font-mono text-xs font-semibold uppercase tracking-[0.14em] ${
                    activePage === item.page ? 'text-ink' : 'text-ink-muted'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNav('contact')}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 border border-ink bg-cta py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-cta-ink"
              >
                Contact
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
