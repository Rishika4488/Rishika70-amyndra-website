import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowRight, ChevronDown} from 'lucide-react';
import {
  DASC_OUTPUTS,
  DASC_RESEARCH_AREAS,
  DASC_TRANSLATION_CHAIN,
  type PageRoute,
} from '../data/amyndraData';
import {BrandLogo} from '../components/BrandLogo';

interface DascPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function DascPage({onNavigate}: DascPageProps) {
  const [openId, setOpenId] = useState<string>(DASC_RESEARCH_AREAS[0].id);

  return (
    <div className="bg-page pt-16 text-ink">
      {/* ── HERO WITH OFFICIAL DASC LOGO ── */}
      <section className="relative overflow-hidden border-b border-line py-16 md:py-24">
        <div aria-hidden="true" className="dasc-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-12">
            <motion.div
              initial={{opacity: 0, scale: 0.96}}
              animate={{opacity: 1, scale: 1}}
              transition={{duration: 0.35}}
              className="shrink-0 border border-line bg-page p-4"
            >
              <BrandLogo brand="dasc" className="h-28 w-28 md:h-36 md:w-36" />
            </motion.div>

            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                Amyndra Labs / Collective
              </p>
              <h1 className="mt-2 font-mono text-5xl font-bold leading-none text-ink md:text-7xl">
                DASC
              </h1>
              <p className="mt-2 font-mono text-sm font-semibold tracking-[0.04em] text-ink-secondary">
                Delhi AI Alignment and Safety Collective
              </p>
              <p className="mt-4 font-mono text-xs font-bold uppercase tracking-[0.14em] text-ink">
                Think in Principles · Build with Proofs
              </p>
              <p className="mt-4 max-w-2xl text-[15px] font-medium leading-relaxed text-ink-secondary md:text-base">
                Transforming foundational intelligence science into practical AI safety frameworks,
                evaluation methodologies, and governance for research and industry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRANSLATION CHAIN ── */}
      <section className="border-b border-line bg-subtle py-10">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-center gap-y-4">
            {DASC_TRANSLATION_CHAIN.map((item) => (
              <div key={item.step} className="flex items-center">
                <div className="px-3 py-1.5 first:pl-0">
                  <div className="font-mono text-[11px] font-bold tracking-[0.14em] text-ink-muted">
                    {item.step}
                  </div>
                  <div className="mt-0.5 font-mono text-xs font-bold uppercase tracking-[0.08em] text-ink whitespace-nowrap">
                    {item.label}
                  </div>
                </div>
                <span className="px-2 font-mono text-sm font-bold text-ink-muted">→</span>
              </div>
            ))}
            <div className="border border-ink bg-card px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink">
              Safer AI Systems
            </div>
          </div>
        </div>
      </section>

      {/* ── COMPACT EXPANDABLE 6 RESEARCH AREAS ── */}
      <section className="border-b border-line py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                Research Programme
              </p>
              <h2 className="mt-2 font-mono text-2xl font-bold text-ink md:text-3xl">
                Scientific Foundations of Safety
              </h2>
            </div>
            <span className="font-mono text-xs font-semibold text-ink-muted">
              Select any area to expand
            </span>
          </div>

          <div className="divide-y divide-line border-y border-line">
            {DASC_RESEARCH_AREAS.map((area) => {
              const isOpen = openId === area.id;
              return (
                <div key={area.id} className="bg-page">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : area.id)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:bg-card-hover md:px-3"
                  >
                    <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-6">
                      <span className="font-mono text-xs font-bold text-ink-muted tabular-nums">
                        {area.id}
                      </span>
                      <span className="font-mono text-base font-bold text-ink md:text-lg">
                        {area.title}
                      </span>
                      <span className="font-mono text-xs font-semibold text-ink-muted">
                        {area.application}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-ink' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{height: 0, opacity: 0}}
                        animate={{height: 'auto', opacity: 1}}
                        exit={{height: 0, opacity: 0}}
                        transition={{duration: 0.2}}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-line bg-subtle px-4 py-6 md:px-12">
                          <p className="max-w-3xl text-[15px] font-medium leading-relaxed text-ink-secondary">
                            {area.thesis}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-xs font-semibold text-ink-muted">
                            {area.tags.map((tag) => (
                              <span key={tag}>· {tag}</span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── METHODOLOGY & OUTPUTS ── */}
      <section className="border-b border-line py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:grid-cols-2">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
              Methodology
            </p>
            <h2 className="mt-2 font-mono text-2xl font-bold text-ink">
              Hypothesis Generation as Primary Research
            </h2>
            <p className="mt-4 text-[15px] font-medium leading-relaxed text-ink-secondary">
              DASC treats hypothesis generation as primary research — identifying conceptual and
              empirical gaps, formalizing rigorous questions, and testing them through mathematical
              and computational modelling.
            </p>
          </div>

          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
              Research Outputs
            </p>
            <div className="mt-4 grid grid-cols-2 gap-px bg-line">
              {DASC_OUTPUTS.map((output) => (
                <div
                  key={output}
                  className="bg-card px-4 py-4 font-mono text-xs font-semibold text-ink"
                >
                  {output}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
              Think in Principles · Build with Proofs
            </p>
            <h3 className="mt-2 font-mono text-2xl font-bold text-ink">Join the Collective</h3>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 border border-ink bg-cta px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-cta-ink transition-colors hover:bg-transparent hover:text-ink"
            >
              Get in Touch
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('research')}
              className="inline-flex items-center gap-2 border border-line-strong px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink hover:bg-card"
            >
              Amyndra Research
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
