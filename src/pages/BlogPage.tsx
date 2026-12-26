import {ArrowUpRight} from 'lucide-react';
import {SOCIAL_LINKS, SUBSTACK_DISPATCHES} from '../data/amyndraData';
import {BrandLogo} from '../components/BrandLogo';

export function BlogPage() {
  return (
    <div className="bg-page pt-16 text-ink">
      <section className="border-b border-line py-14 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
              Amyndra Labs / Writing
            </p>
            <h1 className="mt-3 font-mono text-4xl font-bold tracking-[-0.03em] text-ink md:text-6xl">
              Blog &amp; Dispatches
            </h1>
          </div>

          <a
            href={SOCIAL_LINKS.substack}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:text-ink md:self-auto"
          >
            All on Substack
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="space-y-6">
            {SUBSTACK_DISPATCHES.map((post) => (
              <a
                key={post.id}
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-1 items-center gap-8 border border-line bg-card p-7 transition-colors duration-150 hover:border-ink md:grid-cols-12 md:p-9"
              >
                {(post.useDascLogo || post.coverImage) && (
                  <div className="flex items-center justify-center overflow-hidden border border-line bg-page md:col-span-4">
                    {post.useDascLogo ? (
                      <div className="p-6">
                        <BrandLogo brand="dasc" className="h-24 w-24 md:h-28 md:w-28" />
                      </div>
                    ) : (
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        referrerPolicy="no-referrer"
                        className="aspect-square w-full object-cover grayscale transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                )}

                <div
                  className={
                    post.useDascLogo || post.coverImage ? 'md:col-span-8' : 'md:col-span-12'
                  }
                >
                  <div className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Substack · {post.author}
                  </div>
                  <h2 className="mt-3 font-mono text-xl font-bold leading-snug text-ink md:text-3xl">
                    {post.title}
                  </h2>
                  <p className="mt-2.5 font-serif text-lg font-medium italic leading-relaxed text-ink-secondary">
                    {post.subtitle}
                  </p>

                  <div className="mt-6 inline-flex items-center gap-2 border border-line-strong px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors group-hover:border-ink group-hover:bg-cta group-hover:text-cta-ink">
                    Read on Substack
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
