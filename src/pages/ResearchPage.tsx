import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowRight, ChevronDown} from 'lucide-react';
import {
  RESEARCH_PILLARS,
  SCIENTIFIC_FIELDS,
  type PageRoute,
} from '../data/amyndraData';
import {PillarVisualDiagram} from '../components/PillarVisualDiagram';

interface ResearchPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function ResearchPage({onNavigate}: ResearchPageProps) {
  const [activeId, setActiveId] = useState(RESEARCH_PILLARS[0].id);
  const [showFormal, setShowFormal] = useState(false);

  const current = RESEARCH_PILLARS.find((p) => p.id === activeId) ?? RESEARCH_PILLARS[0];

  const handleSelectPillar = (id: string) => {
    setActiveId(id);
    setShowFormal(false);
  };

  return (
    <div className="bg-page pt-16 text-ink">
      {/* Compact Header */}
      <section className="border-b border-line py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
            Amyndra Labs / Research
          </p>
          <h1 className="mt-3 font-mono text-4xl font-bold tracking-[-0.03em] text-ink md:text-6xl">
            Five Pillars, Visually.
          </h1>
          <p className="mt-4 max-w-xl text-[15px] font-medium leading-relaxed text-ink-secondary md:text-base">
            Explore each foundational idea interactively — switch modes on any diagram to compare
            conventional thinking with Amyndra&apos;s view.
          </p>
        </div>
      </section>

      {/* Interactive Visual Pillar Explorer */}
      <section className="border-b border-line py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-6">
          {/* 5-Pillar Tab Bar */}
          <div
            role="tablist"
            aria-label="Research pillars"
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5"
          >
            {RESEARCH_PILLARS.map((pillar) => {
              const selected = pillar.id === activeId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectPillar(pillar.id)}
                  className={`relative border px-4 py-3.5 text-left transition-colors ${
                    selected
                      ? 'border-ink bg-cta text-cta-ink'
                      : 'border-line bg-card text-ink-secondary hover:border-line-strong hover:text-ink'
                  }`}
                >
                  <div className="font-mono text-[11px] font-bold tracking-[0.14em] opacity-75">
                    {pillar.num}
                  </div>
                  <div className="mt-1 font-mono text-xs font-bold uppercase tracking-[0.06em]">
                    {pillar.shortTitle}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Split */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -6}}
              transition={{duration: 0.2}}
              className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12"
            >
              {/* Visual Concept Canvas */}
              <div className="border border-line bg-page lg:col-span-7">
                <PillarVisualDiagram pillarId={current.id} />
              </div>

              {/* Plain-English First + Optional Formal Details */}
              <div className="flex flex-col justify-between border border-line bg-card p-7 md:p-8 lg:col-span-5">
                <div>
                  <div className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                    Pillar {current.num} · In Simple Terms
                  </div>
                  <h2 className="mt-3 font-serif text-2xl font-medium italic leading-snug text-ink md:text-[28px]">
                    “{current.plainEnglish}”
                  </h2>
                  <p className="mt-4 font-mono text-xs font-bold uppercase tracking-[0.1em] text-ink-muted">
                    {current.title}
                  </p>
                  <p className="mt-2 text-[15px] font-medium leading-relaxed text-ink-secondary">
                    {current.oneLiner}
                  </p>

                  {/* Collapsible Formal / Scientific Detail */}
                  <div className="mt-6 border-t border-line pt-4">
                    <button
                      type="button"
                      aria-expanded={showFormal}
                      onClick={() => setShowFormal((prev) => !prev)}
                      className="flex w-full items-center justify-between font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:text-ink"
                    >
                      <span>Formal Research Lens</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-150 ${
                          showFormal ? 'rotate-180 text-ink' : ''
                        }`}
                      />
                    </button>
                    {showFormal && (
                      <div className="mt-3 space-y-3 text-sm font-medium leading-relaxed text-ink-secondary">
                        <p>{current.summary}</p>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs font-semibold text-ink-muted">
                          {current.tags.map((tag) => (
                            <span key={tag}>· {tag}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-8 border-t border-line pt-5">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink underline underline-offset-4 transition-opacity hover:opacity-75"
                  >
                    Collaborate on {current.shortTitle}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Compact 12 Scientific Fields Index */}
      <section className="py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="font-mono text-xl font-bold text-ink">Connected Fields</h2>
            <span className="font-mono text-xs font-semibold text-ink-muted tabular-nums">
              12 Domains
            </span>
          </div>

          <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3 lg:grid-cols-4">
            {SCIENTIFIC_FIELDS.map((field, i) => (
              <div
                key={field}
                className="bg-card px-4 py-4 transition-colors hover:bg-card-hover"
              >
                <span className="mr-2 font-mono text-xs font-bold text-ink-muted tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-mono text-xs font-semibold text-ink">{field}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
