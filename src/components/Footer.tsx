import {SOCIAL_LINKS, type PageRoute} from '../data/amyndraData';
import {BrandLogo} from './BrandLogo';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

const FOOTER_LINKS: {page: PageRoute; label: string}[] = [
  {page: 'home', label: 'Home'},
  {page: 'research', label: 'Research'},
  {page: 'dasc', label: 'DASC'},
  {page: 'blog', label: 'Blog'},
  {page: 'about', label: 'About'},
  {page: 'contact', label: 'Contact'},
];

export function Footer({onNavigate}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-subtle py-14 text-ink">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
          {/* Dual Logo Lockup: Amyndra Labs + DASC */}
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="transition-opacity hover:opacity-80"
              aria-label="Amyndra Labs Home"
            >
              <BrandLogo brand="amyndra" className="h-11 w-auto" />
            </button>
            <span aria-hidden="true" className="h-7 w-px bg-line-strong" />
            <button
              type="button"
              onClick={() => onNavigate('dasc')}
              className="transition-opacity hover:opacity-85"
              aria-label="DASC Collective"
            >
              <BrandLogo brand="dasc" className="h-10 w-auto" />
            </button>
          </div>

          {/* Navigation + Real Social Links */}
          <div className="flex flex-col gap-5 md:items-end">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-6">
              {FOOTER_LINKS.map((item) => (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => onNavigate(item.page)}
                  className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:text-ink"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex flex-wrap items-center gap-5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
              <a
                href={SOCIAL_LINKS.substack}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ink"
              >
                Substack
              </a>
              <a
                href={SOCIAL_LINKS.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ink"
              >
                X / Twitter
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ink"
              >
                LinkedIn
              </a>
              <span className="text-line-strong">·</span>
              <span className="text-ink-muted">© {year} AMYNDRA LABS</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
