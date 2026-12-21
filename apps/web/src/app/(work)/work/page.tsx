import type { Metadata } from 'next';
import { anchor } from '@/lib/anchor';
import { Phone } from '@/components/bold/chrome';
import { ProductPage } from '@/components/bold/product-page';
import { DemoForm } from '@/components/demo-form';
import { JsonLd, productJsonLd } from '@/components/json-ld';
import { pageMetadata } from '@/components/root-document';
import { productTone } from '@/lib/products';

const description =
  'Munaxa Work runs payroll in Jordan with Social Security and income tax included, and keeps attendance, leave, claims and payroll on one employee record, in Arabic and English, with an app on every employee’s phone.';

export const metadata: Metadata = pageMetadata({
  title: 'Munaxa Work: HR and payroll software for Jordan',
  description,
  path: '/work',
  image: {
    src: '/shots/work-dashboard.png',
    width: 1600,
    height: 1000,
    alt: 'Munaxa Work admin home',
  },
});

// Only what Munaxa Work does today (checked against munaxa-work main, 21 Dec 2026). The example
// employee is always Sally, on a basic salary of 2,430 JOD (owner, 21 Dec 2026).
const features = [
  {
    t: 'A payroll run you can trace',
    d: 'Each line on the payslip shows its rule, rate and base. The run ends with payslips and a bank transfer list.',
  },
  {
    t: 'Attendance from phone and fingerprint',
    d: 'Punches from the app inside the work area, or from the fingerprint machines you already have.',
  },
  {
    t: 'Leave by your own policy',
    d: 'Yearly days by years of service, carry-over and approval steps, set once.',
  },
  {
    t: 'Overtime and claims',
    d: 'Overtime, fuel and other claims approved step by step, then paid in payroll.',
  },
  {
    t: 'Loans and end of service',
    d: 'Advances repaid in instalments; leave payout and end-of-service pay when someone leaves.',
  },
  {
    t: 'Hiring and onboarding',
    d: 'Job openings, candidates, offers and first-day checklists on the same record.',
  },
];

const included = [
  { t: 'Employee records', d: 'Arabic and English names, documents with expiry dates.' },
  { t: 'Shifts and rotas', d: 'Changes from a date, history kept.' },
  { t: 'Excel HR reports', d: 'Payroll cost, Social Security, tax, leave, attendance.' },
  { t: 'Letters', d: 'Salary certificates on request.' },
  { t: 'Announcements', d: 'News to the whole company in the app.' },
  { t: 'Assets', d: 'Laptops and phones issued and returned.' },
  { t: 'Approval stand-ins', d: 'Cover for approvers who are away.' },
  { t: 'Roles', d: 'HR, finance and managers each see their part.' },
];

const faqs = [
  {
    q: 'Who can see salary information?',
    a: 'Only people with the salary viewer role, even inside HR.',
  },
  {
    q: 'Do employees need the app?',
    a: 'No. They can use the employee website too; the app adds clock-in inside the work area and notifications.',
  },
  {
    q: 'Can it follow our leave policies?',
    a: 'Yes. Leave types, yearly days, carry-over and approval steps are set per company.',
  },
  {
    q: 'Can we bring in our current employees and salaries?',
    a: 'Yes. We load your employees and salaries for you, and HR sets each person’s starting leave balance. Clock-ins and shift rotas can be imported from Excel at any time.',
  },
  {
    q: 'Does it pay end of service, unused leave, loans and overtime?',
    a: 'Yes. Each is worked out in the payroll run and shown as its own line on the payslip, including income tax on end of service pay.',
  },
  {
    q: 'Does it work with our fingerprint devices?',
    a: 'Yes, through the Munaxa connector. It reads ZKTeco (ZKBio) and Suprema (BioStar) clocks, and time-clock databases in Access or SQL Server, alongside clock-in from the app.',
  },
  {
    q: 'How is our data kept safe?',
    a: 'Each person sees only what their role allows. Every change is recorded with who made it and when, and sign-in can use two-step or a passkey.',
  },
  {
    q: 'Is it in Arabic?',
    a: 'Yes. The admin website, the employee and manager portals, the app and the payslip are all in Arabic and English.',
  },
  {
    q: 'Do we need other Munaxa products?',
    a: 'No. Munaxa Work is sold and runs on its own. It does not depend on Munaxa School or Munaxa Docs.',
  },
];

const payslip = [
  { t: 'Basic salary', v: '2,430.000' },
  { t: 'Social Security (7.5%)', v: '−182.250' },
  { t: 'Income tax', v: '−77.000' },
  { t: 'Provident fund (2%)', v: '−48.600' },
];

export default function WorkPage() {
  return (
    <>
      <JsonLd
        data={productJsonLd({
          name: 'Munaxa Work',
          category: 'Human capital management',
          description,
          path: '/work',
          image: '/shots/work-dashboard.png',
          faqs,
        })}
      />
      <ProductPage
        product="work"
        links={[
          { label: 'Features', href: anchor('features') },
          { label: 'Payslip', href: '#payslip' },
          { label: 'Apps', href: '#apps' },
          { label: 'Security', href: '#security' },
          { label: 'FAQ', href: '#faq' },
        ]}
        kicker="HR and payroll"
        title={['Run payroll in Jordan,', 'Social Security and income tax included.']}
        lead="Attendance, leave, claims and payroll on one employee record, in Arabic and English. Every number on the payslip shows where it came from."
        cards={[
          {
            label: 'Sally · net pay, December',
            value: '2,122.150',
            note: 'Every line traced',
            ok: true,
          },
          { label: 'Clocked in today', value: '96%', note: 'Inside the work area' },
        ]}
        featuresTitle="HR that runs the month, instead of the month running HR."
        features={features}
        included={included}
        securityTitle="Salary data deserves enterprise-grade protection."
        securityPart="Only salary viewers see pay, even inside HR."
        faqWho="HR teams"
        faqs={faqs}
        endTitle="See Munaxa Work with your own payroll."
        endText="Tell us about your company and payroll cycle. We reply within one working day, Sunday to Thursday, and in 30 minutes we run a month with your own rules."
        form={
          <DemoForm
            product="work"
            kind="demo"
            page="/work"
            namePlaceholder="Sally Haj"
            emailPlaceholder="sally@company.com"
            organization={{ label: 'Company', placeholder: 'Company name' }}
            detail={{ label: 'Employees', placeholder: 'e.g. 120' }}
            submitLabel="Book a 30-minute walk-through"
            submitClassName={productTone.work.solid}
            note="We reply within one working day, Sunday to Thursday."
            sentTitle="Request received."
            sentBody="We’ll reply within one working day, Sunday to Thursday, to agree a time for your walk-through."
          />
        }
      >
        <section id="payslip" className="sec proof">
          <div className="w pgrid">
            <div>
              <div className="ey">Proof, not promises</div>
              <div className="big d">
                2,122<span>.150</span>
              </div>
              <p className="sub" style={{ fontSize: 20 }}>
                Sally’s December payslip on a basic salary of 2,430 JOD. Each line shows its rule,
                and the method was checked against a Jordanian accountant’s real payslips, to the
                last fils.
              </p>
            </div>
            <div className="rows">
              {payslip.map((r) => (
                <div key={r.t}>
                  <span>{r.t}</span>
                  <b>{r.v}</b>
                </div>
              ))}
              <div className="total">
                <span>Net pay (JOD)</span>
                <b>2,122.150</b>
              </div>
            </div>
          </div>
        </section>
        <section id="apps" className="sec">
          <div className="w apps">
            <div>
              <div className="ey">Apps</div>
              <h2 className="h2 m d">On every employee’s phone.</h2>
              <p className="sub">
                The Munaxa Work app for Android and iPhone. Clock in only inside the work area, ask
                for leave, claims and letters, and open payslips. Managers approve from the same
                app.
              </p>
            </div>
            <div className="phones">
              <Phone
                src="/screens/iphone/work-home.webp"
                alt="Munaxa Work app home: clock in, the work area on the map and leave days"
              />
              <Phone
                src="/screens/iphone/work-leave.webp"
                alt="Munaxa Work app: leave days, requests and claims"
                className="up"
              />
              <Phone
                src="/screens/iphone/work-payslip.webp"
                alt="Munaxa Work app: Sally’s payslip, net pay 2,122.150 JOD"
              />
            </div>
          </div>
        </section>
      </ProductPage>
    </>
  );
}
