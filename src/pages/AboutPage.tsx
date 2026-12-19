import {ArrowUpRight} from 'lucide-react';
import {
  FOUNDER_PRINCIPLES,
  SOCIAL_LINKS,
  type PageRoute,
} from '../data/amyndraData';
import {BrandLogo} from '../components/BrandLogo';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({onNavigate}: AboutPageProps) {
  return (
    <div className="bg-page pt-16 text-ink">
      {/* Header + Both Logos */}
      <section className="border-b border-line py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
            Amyndra Labs / About
          </p>
          <h1 className="mt-3 font-mono text-4xl font-bold tracking-[-0.03em] text-ink md:text-6xl">
            Not Artificial Intelligence.
            <br />
            <span className="text-ink-muted">Intelligence Itself.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] font-medium leading-relaxed text-ink-secondary md:text-base">
            An independent research space studying intelligence before computation, identity, and
            cognition.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-8 border-t border-line pt-8">
            <BrandLogo brand="amyndra" className="h-12 w-auto" />
            <span aria-hidden="true" className="h-8 w-px bg-line-strong" />
            <BrandLogo brand="dasc" className="h-11 w-auto" />
          </div>
        </div>
      </section>

      {/* Founder: Rishika Rai + 4 Principles */}
      <section className="py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
              Founder
            </p>
            <h2 className="mt-2 font-mono text-3xl font-bold text-ink">Rishika Rai</h2>
            <p className="mt-4 text-[15px] font-medium leading-relaxed text-ink-secondary">
              Interdisciplinary AI researcher studying alignment, sycophancy, and internal coherence
              from first principles.
            </p>
            <p className="mt-3 text-[15px] font-medium leading-relaxed text-ink-secondary">
              Completed TARA (Technical Alignment Research Accelerator) and pursuing a Master of
              Science in AI &amp; ML, with training in Business Analytics and a Bachelor of Commerce
              from Delhi University. Previously worked in finance as a Risk Analyst at Moody&rsquo;s
              Analytics, focusing on catastrophic risk modelling.
            </p>

            <div className="mt-6 flex flex-wrap gap-5 font-mono text-xs font-semibold uppercase tracking-[0.12em]">
              <a
                href={SOCIAL_LINKS.substack}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink underline underline-offset-4 hover:opacity-75"
              >
                Substack <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink-secondary hover:text-ink"
              >
                LinkedIn <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-1 text-ink-secondary hover:text-ink"
              >
                Contact <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:col-span-7">
            {FOUNDER_PRINCIPLES.map((item) => (
              <div key={item.label} className="bg-card p-6">
                <div className="font-mono text-xs font-bold tracking-[0.14em] text-ink">
                  {item.label}
                </div>
                <p className="mt-2.5 text-[15px] font-medium leading-relaxed text-ink-secondary">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
