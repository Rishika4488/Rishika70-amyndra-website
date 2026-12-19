import {useState, type FormEvent} from 'react';
import {ArrowUpRight, Check, Mail} from 'lucide-react';
import {CONTACT_WELCOME, SOCIAL_LINKS} from '../data/amyndraData';

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    track: 'Research Collaboration',
    message: '',
  });

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Amyndra Labs] ${form.track} — ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nInquiry Type: ${form.track}\n\n${form.message}`,
    );
    return `mailto:${SOCIAL_LINKS.infoEmail}?cc=${encodeURIComponent(SOCIAL_LINKS.email)}&subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${SOCIAL_LINKS.infoEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          inquiry_type: form.track,
          message: form.message,
          _subject: `[Amyndra Labs] ${form.track} — ${form.name}`,
          _replyto: form.email,
          _cc: SOCIAL_LINKS.email,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || (data && data.success === 'false')) {
        throw new Error(data?.message || 'Unable to send message right now.');
      }

      setSubmitted(true);
    } catch {
      setError(
        `Could not send automatically right now. Please use the email button below or write directly to ${SOCIAL_LINKS.infoEmail}.`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-page pt-16 text-ink">
      <section className="border-b border-line py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
            Amyndra Labs / Contact
          </p>
          <h1 className="mt-3 font-mono text-4xl font-bold tracking-[-0.03em] text-ink md:text-6xl">
            Interested in Intelligence Science?
          </h1>
          <p className="mt-4 max-w-xl text-[15px] font-medium leading-relaxed text-ink-secondary md:text-base">
            We welcome researchers, thinkers, and collaborators exploring the foundations of
            intelligence and DASC safety programmes.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-12">
          {/* Left: Direct Channels & Who We Welcome */}
          <div className="space-y-10 lg:col-span-5">
            <div>
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Direct Channels
              </div>
              <div className="mt-3 flex flex-col items-start gap-2.5">
                <a
                  href={`mailto:${SOCIAL_LINKS.infoEmail}`}
                  className="inline-flex items-center gap-2.5 font-mono text-base font-semibold text-ink underline underline-offset-4 transition-opacity hover:opacity-75"
                >
                  <Mail className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                  {SOCIAL_LINKS.infoEmail}
                </a>
                <a
                  href={`mailto:${SOCIAL_LINKS.email}`}
                  className="inline-flex items-center gap-2.5 font-mono text-base font-semibold text-ink-secondary underline underline-offset-4 transition-colors hover:text-ink"
                >
                  <Mail className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                  {SOCIAL_LINKS.email}
                </a>
              </div>

              <div className="mt-5 flex flex-wrap gap-5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary">
                <a
                  href={SOCIAL_LINKS.substack}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-ink"
                >
                  Substack <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={SOCIAL_LINKS.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-ink"
                >
                  X / Twitter <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-ink"
                >
                  LinkedIn <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div>
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                We Welcome
              </div>
              <div className="mt-4 divide-y divide-line border-y border-line">
                {CONTACT_WELCOME.map((item) => (
                  <div
                    key={item.role}
                    className="flex items-baseline justify-between gap-4 py-3.5 text-sm"
                  >
                    <span className="font-mono text-xs font-bold text-ink">{item.role}</span>
                    <span className="text-right text-sm font-medium text-ink-secondary">
                      {item.scope}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Clean Inquiry Form */}
          <div className="border border-line bg-card p-7 md:p-9 lg:col-span-7">
            {submitted ? (
              <div className="py-10">
                <div className="inline-flex h-10 w-10 items-center justify-center bg-cta text-cta-ink">
                  <Check className="h-5 w-5" />
                </div>
                <h2 className="mt-5 font-mono text-2xl font-bold text-ink">Message Sent</h2>
                <p className="mt-2 max-w-md text-[15px] font-medium leading-relaxed text-ink-secondary">
                  Thank you, {form.name}. Your note regarding {form.track} has been sent to{' '}
                  {SOCIAL_LINKS.infoEmail}. You can also write directly to {SOCIAL_LINKS.email}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setError(null);
                    setForm({name: '', email: '', track: 'Research Collaboration', message: ''});
                  }}
                  className="mt-6 border border-line-strong px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink hover:border-ink"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm((f) => ({...f, name: e.target.value}))}
                      placeholder="Your name"
                      className="mt-2 w-full border border-line-strong bg-page px-4 py-3 font-mono text-sm font-medium text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((f) => ({...f, email: e.target.value}))}
                      placeholder="your@email.com"
                      className="mt-2 w-full border border-line-strong bg-page px-4 py-3 font-mono text-sm font-medium text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-track"
                    className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary"
                  >
                    Inquiry Type
                  </label>
                  <select
                    id="contact-track"
                    value={form.track}
                    onChange={(e) => setForm((f) => ({...f, track: e.target.value}))}
                    className="mt-2 w-full border border-line-strong bg-page px-4 py-3 font-mono text-sm font-medium text-ink focus:border-ink focus:outline-none"
                  >
                    <option>Research Collaboration</option>
                    <option>DASC Membership</option>
                    <option>Reading Group / Workshop</option>
                    <option>General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm((f) => ({...f, message: e.target.value}))}
                    placeholder="Share your research interest, question, or proposal..."
                    className="mt-2 w-full resize-none border border-line-strong bg-page px-4 py-3 font-mono text-sm font-medium text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="border border-line-strong bg-subtle p-4 text-sm font-medium text-ink-secondary">
                    <p>{error}</p>
                    <a
                      href={buildMailtoHref()}
                      className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink underline underline-offset-4 hover:opacity-75"
                    >
                      Open in Email App <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full border border-ink bg-cta py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-cta-ink transition-colors hover:bg-transparent hover:text-ink disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
