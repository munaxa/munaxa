/* eslint-disable @next/next/no-img-element -- static screenshots served as they are; the Worker has no image optimiser binding. */
import type { Metadata } from 'next';
import type { BrandedProductId } from '@munaxa/ui';
import {
  AppIcon,
  Footer,
  HubHeader,
  Phone,
  ProductLockup,
  productNames,
  productOrder,
} from '@/components/bold/chrome';
import { JsonLd, hubJsonLd } from '@/components/json-ld';
import { pageMetadata } from '@/components/root-document';
import { productRoutes } from '@/lib/products';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Munaxa: HR and payroll, school management and document control software',
  description:
    'Munaxa makes three separate applications: Munaxa Work for HR and payroll, Munaxa School for school management, and Munaxa Docs for document control. Each is bought, set up and used on its own.',
  path: '/',
  image: {
    src: site.ogImage,
    width: 1200,
    height: 630,
    alt: 'Munaxa: Work, School and Docs',
  },
});

/** Brand questions, answered from what the rest of the page says. Mirrored into FAQPage data. */
const faqs = [
  {
    q: 'What is Munaxa?',
    a: 'Munaxa is a software company that makes three separate applications: Munaxa Work, for HR and payroll; Munaxa School, a school management system for K-12 schools; and Munaxa Docs, for controlled documents and records.',
  },
  {
    q: 'Do I have to buy all three products?',
    a: 'No. Each Munaxa product is sold and set up on its own, with no bundle. Munaxa Work, Munaxa School and Munaxa Docs do not depend on each other.',
  },
  {
    q: 'How does Munaxa keep data secure?',
    a: 'Every product runs on the same Munaxa security platform: each organisation’s data kept apart, one sign-in with two-step sign-in and passkeys, roles that limit what each person sees, and a history in which every change is chained to the one before.',
  },
  {
    q: 'Does Munaxa work in Arabic?',
    a: 'Yes. Munaxa Work, Munaxa School and Munaxa Docs work in Arabic and English, with right-to-left layout. Each person chooses their language.',
  },
  {
    q: 'How do I get in touch?',
    a: 'Email info@munaxa.com or use the contact page. Tell us which product you are interested in and what you use today, and we reply within one working day, Sunday to Thursday.',
  },
];

interface Band {
  product: BrandedProductId;
  title: string;
  text: string;
  points: string[];
  shot: string;
  shotAlt: string;
  phone?: { src: string; alt: string };
}

const bands: Band[] = [
  {
    product: 'work',
    title: 'HR and payroll.',
    text: 'For companies: attendance, leave, claims and payroll, with an app on every employee’s phone.',
    points: [
      'Social Security and income tax on every payslip',
      'Clock in only inside the work area',
      'Bank transfer list when the run is final',
    ],
    shot: '/shots/work-dashboard.webp',
    shotAlt: 'Munaxa Work admin home: who is in today, approvals waiting and the payroll month',
    phone: {
      src: '/screens/iphone/work-home.webp',
      alt: 'Munaxa Work app: clock in and leave days',
    },
  },
  {
    product: 'school',
    title: 'School management.',
    text: 'For K-12 schools: admissions, timetables, attendance, grades, fees and families.',
    points: [
      'Timetables that solve their own conflicts',
      'Parent, teacher and bus driver apps',
      'Fees and balances, hidden with one click',
    ],
    shot: '/shots/school-dashboard.webp',
    shotAlt: 'Munaxa School dashboard: students, attendance today and fee collection',
    phone: {
      src: '/screens/iphone/school-parent-bus.webp',
      alt: 'Munaxa School parent app: the school bus on the map, on its way',
    },
  },
  {
    product: 'docs',
    title: 'Document control.',
    text: 'For quality and compliance teams: controlled documents, approvals and a history auditors can check.',
    points: [
      'Permanent numbers and revisions',
      'Approvals with deadlines and stand-ins',
      'Witnessed electronic signatures',
    ],
    shot: '/shots/docs-dashboard.webp',
    shotAlt: 'Munaxa Docs home: approvals waiting, the documents on your desk and favourites',
  },
];

const pickLine: Record<BrandedProductId, string> = {
  work: 'HR and payroll',
  school: 'School management',
  docs: 'Document control',
};

const security = [
  { t: 'Your data kept apart', d: 'Every organisation is separated and checked on every request.' },
  { t: 'One sign-in', d: 'Two-step sign-in and passkeys, fingerprint or face in the apps.' },
  { t: 'See only your part', d: 'Roles decide who sees salaries, fees and each library.' },
  { t: 'History that can’t be quietly changed', d: 'Every change is chained to the one before.' },
];

export default function HubPage() {
  return (
    <div className="bx p-corp">
      <JsonLd data={hubJsonLd(faqs)} />
      <section className="hero">
        <div className="art" aria-hidden="true" />
        <div className="glow" aria-hidden="true" />
        <HubHeader />
        <div className="w hcont" style={{ paddingBottom: 110 }}>
          <h1 className="h1 d">
            Three products.
            <br />
            <span className="g">Pick the one you need.</span>
          </h1>
          <p className="lead">
            Munaxa makes three separate applications. Each one is bought, set up and used on its
            own.
          </p>
          <div className="pick">
            {productOrder.map((p) => (
              <a key={p} href={productRoutes[p]} className={`glass p-${p}`}>
                <AppIcon product={p} size={30} />
                <div className="t d">{productNames[p]}</div>
                <div className="s">{pickLine[p]} →</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <main>
        {bands.map((b, i) => (
          <section key={b.product} className={`band p-${b.product}${i % 2 === 1 ? ' rev' : ''}`}>
            <div className="bg" aria-hidden="true" />
            <div className="sh" aria-hidden="true" />
            <div className="w">
              <div>
                <ProductLockup product={b.product} height={40} className="lock" />
                <h2 className="d">{b.title}</h2>
                <p>{b.text}</p>
                <ul className="ticks">
                  {b.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <div className="ctas">
                  <a className="btn white" href={productRoutes[b.product]}>
                    Explore {productNames[b.product]} →
                  </a>
                  <a className="btn glass" href={`${productRoutes[b.product]}#demo`}>
                    Book a walk-through
                  </a>
                </div>
              </div>
              <div className="vis2">
                <div className="shot">
                  <img src={b.shot} alt={b.shotAlt} width={1600} height={1000} loading="lazy" />
                </div>
                {b.phone && (
                  <div className="phn">
                    <Phone src={b.phone.src} alt={b.phone.alt} />
                  </div>
                )}
              </div>
            </div>
          </section>
        ))}

        <section id="security" className="sec night" style={{ padding: '90px 0' }}>
          <div className="w secgrid">
            <div>
              <div className="ey">Security</div>
              <h2 className="d">Separate products, one security platform.</h2>
              <p className="sub">
                Work, School and Docs are sold separately, but all three run on the same Munaxa
                security core.
              </p>
            </div>
            <div className="tiles">
              {security.map((s) => (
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
            <h2 className="h2 m d">Questions people ask us.</h2>
            <div className="faq2">
              {faqs.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
