import { Footer, HubHeader } from '@/components/bold/chrome';

/**
 * The frame for the hub's text pages (About, Contact, Privacy, Terms): the dark hub header with a
 * short title band, then a single readable column on white, then the shared footer.
 */
export function InfoPage({
  eyebrow,
  title,
  intro,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  /** Shown under the title on legal pages, e.g. "13 October 2026". */
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bx p-corp">
      <section className="hero plain-hero">
        <div className="art" aria-hidden="true" />
        <div className="glow" aria-hidden="true" />
        <HubHeader />
        <div className="w hcont">
          <div className="ey on-dark">{eyebrow}</div>
          <h1 className="h1 d">{title}</h1>
          {updated && <p className="lead">Last updated: {updated}</p>}
          {intro && <p className="lead">{intro}</p>}
        </div>
      </section>
      <main className="mx-auto max-w-3xl px-6 pt-16 pb-28 sm:px-8">{children}</main>
      <Footer />
    </div>
  );
}

/** One section of a text page. A string is a paragraph; an array of strings is a bullet list. */
export interface ProseSection {
  id: string;
  heading: string;
  body: (string | string[])[];
}

/** Sections with an anchor each, so a clause can be linked to directly. Legal pages number them. */
export function ProseSections({
  sections,
  numbered = true,
}: {
  sections: ProseSection[];
  numbered?: boolean;
}) {
  return (
    <div className="flex flex-col gap-11">
      {sections.map((s, i) => (
        <section key={s.id} id={s.id} className="scroll-mt-24">
          <h2 className="font-display text-2xl leading-snug font-semibold tracking-tight">
            {numbered && `${i + 1}. `}
            {s.heading}
          </h2>
          <div className="mt-4 flex flex-col gap-4 text-base leading-relaxed text-neutral-700">
            {s.body.map((b, j) =>
              typeof b === 'string' ? (
                <p key={j}>{b}</p>
              ) : (
                <ul key={j} className="flex list-disc flex-col gap-2 ps-6 marker:text-primary-500">
                  {b.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              ),
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
