import type { ReactNode } from 'react';
import type { BrandedProductId } from '@munaxa/ui';
import { Footer, ProductHeader, ProductLockup, type Link } from './chrome';
import { anchor } from '@/lib/anchor';

export interface Item {
  t: string;
  d: string;
}

export interface HeroCard {
  label: string;
  value: string;
  note: string;
  /** Shown with a tick, in green. */
  ok?: boolean;
}

/** One product's page: its own header, hero, features, product-only sections, FAQ and form. */
export function ProductPage(p: {
  product: BrandedProductId;
  links: Link[];
  kicker: string;
  title: [string, string];
  lead: string;
  cards: HeroCard[];
  featuresTitle: string;
  features: Item[];
  /** The product's own sections between the features and "Also included". */
  children: ReactNode;
  included: Item[];
  securityTitle: string;
  securityPart: string;
  faqWho: string;
  faqs: { q: string; a: string }[];
  endTitle: string;
  endText: string;
  form: ReactNode;
}) {
  return (
    <div className={`bx p-${p.product}`}>
      <section className="hero">
        <div className="art" aria-hidden="true" />
        <div className="glow" aria-hidden="true" />
        <ProductHeader
          product={p.product}
          links={p.links}
          cta={{ label: 'Book a walk-through', href: '#demo' }}
        />
        <div className="w hcont">
          <div className="plock">
            <ProductLockup product={p.product} height={52} />
            <span className="kicker glass">{p.kicker}</span>
          </div>
          <h1 className="h1 d">
            {p.title[0]} <span className="g">{p.title[1]}</span>
          </h1>
          <p className="lead">{p.lead}</p>
          <div className="ctas">
            <a className="btn white" href="#demo">
              Book a 30-minute walk-through →
            </a>
            <a className="btn glass" href={anchor('features')}>
              See the features
            </a>
          </div>
        </div>
        <div className="floaters">
          {p.cards.map((c) => (
            <div key={c.label} className="fcard glass">
              <div className="k">{c.label}</div>
              <div className="v d">{c.value}</div>
              <div className={c.ok ? 'ok' : 'note'}>
                {c.ok ? '✓ ' : ''}
                {c.note}
              </div>
            </div>
          ))}
        </div>
      </section>

      <main>
        <section id="features" className="sec">
          <div className="w">
            <div className="ey">Features</div>
            <h2 className="h2 d">{p.featuresTitle}</h2>
            <div className="feat">
              {p.features.map((f, i) => (
                <div key={f.t} className={`fe${i === 0 || i === 4 ? ' dk' : ''}`}>
                  <div className="n">0{i + 1}</div>
                  <h3 className="d">{f.t}</h3>
                  <p>{f.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {p.children}

        <section className="sec" style={{ paddingTop: 40 }}>
          <div className="w">
            <div className="ey">Also included</div>
            <h2 className="h2 m d">In every licence, with no add-ons.</h2>
            <div className="inc">
              {p.included.map((x) => (
                <div key={x.t}>
                  <b>{x.t}</b>
                  <span>{x.d}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="security" className="sec night" style={{ padding: '90px 0' }}>
          <div className="w secgrid">
            <div>
              <div className="ey">Security</div>
              <h2 className="d">{p.securityTitle}</h2>
            </div>
            <div className="tiles">
              {[
                {
                  t: 'Your data kept apart',
                  d: 'Every organisation is separated and checked on every request.',
                },
                {
                  t: 'One sign-in',
                  d: 'Two-step sign-in and passkeys, fingerprint or face in the apps.',
                },
                { t: 'See only your part', d: p.securityPart },
                {
                  t: 'History that can’t be quietly changed',
                  d: 'Every change is chained to the one before.',
                },
              ].map((s) => (
                <div key={s.t}>
                  <b>{s.t}</b>
                  <span>{s.d}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="sec">
          <div className="w">
            <div className="ey">FAQ</div>
            <h2 className="h2 m d">Questions {p.faqWho} ask us.</h2>
            <div className="faq2">
              {p.faqs.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="demo" className="pend">
          <div className="bg" aria-hidden="true" />
          <div className="sh" aria-hidden="true" />
          <div className="w">
            <div>
              <h2 className="d">{p.endTitle}</h2>
              <p>{p.endText}</p>
            </div>
            <div className="fm">{p.form}</div>
          </div>
        </section>
      </main>
      <Footer product={p.product} />
    </div>
  );
}
