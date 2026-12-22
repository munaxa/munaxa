import type { Metadata } from 'next';
import { anchor } from '@/lib/anchor';
import { ProductPage } from '@/components/bold/product-page';
import { DemoForm } from '@/components/demo-form';
import { JsonLd, productJsonLd } from '@/components/json-ld';
import { pageMetadata } from '@/components/root-document';
import { productTone } from '@/lib/products';

const description =
  'Munaxa Docs is a document control system with controlled lifecycles, approval workflows, witnessed electronic signatures, search inside every file and a tamper-evident audit trail.';

export const metadata: Metadata = pageMetadata({
  title: 'Munaxa Docs: Document control and management system',
  description,
  path: '/docs',
  image: {
    src: '/shots/docs-dashboard.png',
    width: 1600,
    height: 1000,
    alt: 'Munaxa Docs home',
  },
});

const features = [
  {
    t: 'Lifecycle and revisions',
    d: 'Draft, review, approval, published and retired; a permanent number on approval.',
  },
  {
    t: 'Number on every approved copy',
    d: 'Document number and revision printed on every page, including Word, Excel and drawings.',
  },
  {
    t: 'Approval workflows',
    d: 'Steps in order, deadlines, escalation and delegation while people are away.',
  },
  {
    t: 'Witnessed e-signatures',
    d: 'The signer is checked again and the meaning of each signature recorded.',
  },
  {
    t: 'Search inside every file',
    d: 'Full-text search, including scanned paper, filtered by what each reader may see.',
  },
  {
    t: 'Retention and legal hold',
    d: 'Keep each document type for as long as it must be kept, and freeze records under legal hold.',
  },
];

const included = [
  { t: 'Controlled templates', d: 'New documents start from approved ones.' },
  { t: 'Check out and check in', d: 'One editor at a time, nothing overwritten.' },
  { t: 'Bulk actions', d: 'Approve or update many at once.' },
  { t: 'Dashboards', d: 'Overdue approvals by department.' },
  { t: 'API and webhooks', d: 'Connect other systems.' },
  { t: 'Company sign-in', d: 'Sign in with your identity provider.' },
  { t: 'Your own mail server', d: 'Notifications from your company email.' },
  { t: 'Drawings', d: 'DWG and DXF with the number in the title block.' },
];

const faqs = [
  {
    q: 'How is this different from SharePoint or Google Drive?',
    a: 'File shares store files. Munaxa Docs controls records: every document has a permanent number, a lifecycle, an owner and a history that cannot be quietly changed, with workflows and signatures built in.',
  },
  {
    q: 'Will it satisfy our auditors?',
    a: 'It is built for audit. Signatures check the signer again and record their meaning, the history is chained so it cannot be quietly changed, and retention and legal hold are built in.',
  },
  {
    q: 'Will Munaxa Docs get us ISO 9001 certified?',
    a: 'No software can certify a company: an accredited certification body audits you. Munaxa Docs runs the document control that ISO 9001:2015 and the new ISO 9001:2026 ask for: numbered documents and revisions, approvals and e-signatures, access per library, retention, and a history your auditor can check. Management reviews, internal audits and corrective actions are run outside Docs.',
  },
  {
    q: 'Can it connect to our other systems?',
    a: 'Yes, through the API, webhooks and sign-in with your company’s identity provider.',
  },
  {
    q: 'Do we need other Munaxa products?',
    a: 'No. Munaxa Docs is sold and runs on its own. It does not depend on Munaxa Work or Munaxa School.',
  },
];

const audit = [
  { t: 'Signature witnessed · SOP-2026-0014', h: 'Sally Haj · 09:42' },
  { t: 'Revision 3 published', h: 'Omar Nasser · 09:15' },
  { t: 'Legal hold applied · Contracts', h: 'Yesterday · 16:30' },
  { t: 'Approval delegated · 3 days', h: 'Lina Saleh · Yesterday' },
];

export default function DocsPage() {
  return (
    <>
      <JsonLd
        data={productJsonLd({
          name: 'Munaxa Docs',
          category: 'Document management system',
          description,
          path: '/docs',
          image: '/shots/docs-dashboard.png',
          faqs,
        })}
      />
      <ProductPage
        product="docs"
        links={[
          { label: 'Features', href: anchor('features') },
          { label: 'Audit', href: '#audit' },
          { label: 'Security', href: '#security' },
          { label: 'FAQ', href: '#faq' },
        ]}
        kicker="Document control"
        title={['Every document', 'a controlled record.']}
        lead="Know which version is in force, who approved it and when. Approvals that keep moving, witnessed e-signatures and a history auditors can check."
        cards={[
          {
            label: 'SOP-2026-0014 · Rev 3',
            value: 'In force',
            note: 'History chain verified',
            ok: true,
          },
          { label: 'Awaiting approval', value: '4', note: 'Two due this week' },
        ]}
        featuresTitle="A file share stores files. Munaxa Docs controls them."
        features={features}
        included={included}
        securityTitle="Controlled documents deserve enterprise-grade protection."
        securityPart="Each reader sees only the libraries they are allowed to."
        faqWho="quality teams"
        faqs={faqs}
        endTitle="See Munaxa Docs with one of your procedures."
        endText="Tell us which documents you control today. We reply within one working day, Sunday to Thursday, and in 30 minutes we take one through review, approval and publication."
        form={
          <DemoForm
            product="docs"
            page="/docs"
            namePlaceholder="Sally Haj"
            emailPlaceholder="sally@company.com"
            organization={{ label: 'Organisation', placeholder: 'Company name' }}
            detail={{ label: 'Users', placeholder: 'e.g. 40' }}
            submitLabel="Book a 30-minute walk-through"
            submitClassName={productTone.docs.solid}
            note="We reply within one working day, Sunday to Thursday."
            sentTitle="Request received."
            sentBody="We’ll reply within one working day, Sunday to Thursday, to agree a time for your walk-through."
          />
        }
      >
        <section id="audit" className="sec night">
          <div className="w pgrid">
            <div>
              <div className="ey on-dark">Built for audit</div>
              <h2 className="h2 d">Give auditors evidence they can check.</h2>
              <p className="sub">
                Every action is chained to the one before. If anything in the past is altered, the
                chain stops matching the next time it is verified.
              </p>
            </div>
            <div className="log">
              <div className="top">
                <b>Audit log</b>
                <span className="pill">Chain intact</span>
              </div>
              {audit.map((a) => (
                <div key={a.t} className="row">
                  <span>{a.t}</span>
                  <span className="who">{a.h}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ProductPage>
    </>
  );
}
