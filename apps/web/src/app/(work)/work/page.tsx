import type { Metadata } from 'next';
import { DemoForm } from '@/components/demo-form';
import { Faq } from '@/components/faq';
import { pageMetadata } from '@/components/root-document';
import { JsonLd, productJsonLd } from '@/components/json-ld';
import {
  LeaveMock,
  OnboardingMock,
  PayrollMock,
  PayslipMock,
  ReviewMock,
} from '@/components/mocks/work';
import {
  Capabilities,
  DemoBand,
  Facts,
  Feature,
  FeaturesIntro,
  ProductHero,
  SecurityStrip,
} from '@/components/product-sections';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { anchor } from '@/lib/anchor';
import { productTone } from '@/lib/products';
import { site } from '@/lib/site';

const description =
  'Munaxa Work runs payroll in Jordan with Social Security and income tax included, and keeps hiring, attendance, leave and performance on one employee record, in Arabic and English.';

export const metadata: Metadata = pageMetadata({
  title: 'Munaxa Work: HR and payroll software for Jordan',
  description,
  path: '/work',
  image: {
    src: '/shots/work-dashboard.png',
    width: 1600,
    height: 1000,
    alt: 'Munaxa Work HR dashboard',
  },
});

// Only what Munaxa Work does today (walkthrough M-6, 29 Nov 2026). Expense claims, e-signature,
// payslip self-service, reports and exports were listed here and do not exist yet; they come back
// when they ship.
const capabilities = [
  { t: 'Org structure', d: 'Legal entities, departments, positions and reporting lines.' },
  {
    t: 'Employee records',
    d: 'Names in Arabic and English, identifiers, contacts and employment history.',
  },
  {
    t: 'Documents',
    d: 'Contracts and ID documents on the employee record, with expiry dates and verification.',
  },
  {
    t: 'Schedules and attendance',
    d: 'Work schedules and rest days that leave and attendance count against.',
  },
  { t: 'Training records', d: 'Courses, certifications and renewal dates per employee.' },
  { t: 'Letters', d: 'Employment letters issued from the employee record.' },
  { t: 'Assets', d: 'Laptops, phones and cards issued to employees, and returned on exit.' },
  { t: 'Roles and permissions', d: 'HR, finance and managers each see only what they need.' },
];

const launchFaq = {
  q: 'When is Munaxa Work available?',
  a: 'Munaxa Work is launching soon. Waitlist members get early onboarding and help configuring payroll and leave rules before launch.',
};

const faqs = [
  {
    q: 'Is it sold separately from other Munaxa products?',
    a: 'Yes. Munaxa Work has its own license and runs on its own. It does not depend on Munaxa School or Munaxa Docs.',
  },
  {
    q: 'Can it follow our leave policies?',
    a: 'Yes. Leave types, accruals, carry-over and working schedules are configured, not custom-coded, so the system applies your policy consistently.',
  },
  {
    q: 'Who can see salary information?',
    a: 'Only roles you allow. Access is role-based, and fields a person is not permitted to see, such as national IDs and pay, are withheld from them.',
  },
];

// Wording follows `site.workLaunchingSoon`, as the design's "Launching soon" toggle did.
const copy = site.workLaunchingSoon
  ? {
      ctaShort: 'Join the waitlist',
      ctaLong: 'Join the waitlist',
      demoTitle: 'Be first in line when Munaxa Work launches.',
      demoSub:
        'Waitlist members get early onboarding and help setting up payroll and leave rules before launch.',
      formNote: 'We’ll contact you before launch to plan your onboarding.',
      sentTitle: 'You’re on the list.',
      sentBody: 'We’ll be in touch before launch to plan your onboarding.',
      faqs: [launchFaq, ...faqs],
    }
  : {
      ctaShort: 'Book a walk-through',
      ctaLong: 'Book a 30-minute walk-through',
      demoTitle: 'Book a 30-minute walk-through of Munaxa Work.',
      demoSub:
        'Tell us about your company and your payroll cycle. We reply within one working day, Sunday to Thursday, to agree a time, and in the call we run a month of payroll, leave and attendance in Munaxa Work.',
      formNote: 'We reply within one working day, Sunday to Thursday.',
      sentTitle: 'Request received.',
      sentBody:
        'We’ll reply within one working day, Sunday to Thursday, to agree a time for your walk-through.',
      faqs,
    };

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
          faqs: copy.faqs,
        })}
      />
      <SiteHeader
        product="work"
        links={[
          { label: 'Features', href: anchor('features') },
          { label: 'FAQ', href: '#faq' },
        ]}
        cta={{ label: copy.ctaShort, href: '#demo' }}
      />
      <main>
        <ProductHero
          product="work"
          kicker="HR and payroll software for Jordan"
          {...(site.workLaunchingSoon ? { badge: 'Launching soon' } : {})}
          title="Run payroll in Jordan, Social Security and income tax included."
          sub="Leave, attendance and payroll on one employee record, in Arabic and English. Every number on the payslip shows where it came from."
          primaryCta={copy.ctaLong}
          bullets={[
            'Hire-to-retire on one record',
            'Arabic and English, right to left',
            'Sensitive fields hidden by role',
          ]}
          shot={{
            src: '/shots/work-dashboard.png',
            alt: 'Munaxa Work HR dashboard',
            url: 'work.munaxa.com',
          }}
        />
        <Feature
          product="work"
          id="jordan-payroll"
          label="Payroll in Jordan"
          title="Checked line by line against payslips from a Jordanian accountant."
          body="Munaxa Work calculates Jordanian Social Security and income tax for every employee, then gives you the payslips and the bank transfer list. We ran it against real payslips prepared by a Jordanian accountant, and every line matched to the fils."
          checks={[
            'Social Security on each employee’s Social Security wage',
            'Income tax from the yearly brackets and exemptions',
            'Payslips and a bank transfer list when the run is final',
          ]}
          visual={<PayslipMock />}
        />
        <Facts
          items={[
            {
              value: '1',
              text: 'Employee record shared by recruitment, time, pay and performance.',
            },
            {
              value: '4',
              text: 'Connected modules: hiring and onboarding, time and leave, payroll, and performance.',
            },
            { value: '2', text: 'Languages on every record: Arabic and English.' },
          ]}
        />
        <FeaturesIntro
          product="work"
          title="HR that runs the month, instead of the month running HR."
        />
        <Feature
          product="work"
          index="01"
          label="Hiring and onboarding"
          title="From signed offer to productive first day."
          body="Requisitions, candidates and offers lead straight into an onboarding checklist. Each task has an owner and a due date, and the new hire's record is ready before they arrive."
          checks={[
            'Offers approved before they are made',
            'Onboarding tasks with owners and due dates',
          ]}
          visual={<OnboardingMock />}
        />
        <Feature
          product="work"
          index="02"
          label="Time and leave"
          title="Your leave policy, applied the same way every time."
          body="Leave types, accruals and carry-over are configured once. Every request is counted against the employee's own working week, so a Sunday to Thursday schedule is counted as one."
          checks={['Working days counted from each schedule', 'Balances kept per leave type']}
          visual={<LeaveMock />}
          visualFirst
        />
        <Feature
          product="work"
          index="03"
          label="Payroll"
          title="Payroll runs you can trace."
          body="Runs are calculated from each contract's pay, approved leave and recorded attendance, reviewed and approved before they are final, and every line keeps the reason it was calculated. Jordanian Social Security and income tax are built in. Other countries are added one at a time, once a payroll specialist has verified them."
          checks={['Approval before a run is final', 'Every line traceable to its source']}
          visual={<PayrollMock />}
        />
        <Feature
          product="work"
          index="04"
          label="Performance"
          title="Reviews built on a year of evidence."
          body="Goals and review templates live on the employee record. When the review cycle opens, reviewers are invited, and HR can see progress and calibrate across teams."
          checks={[
            'Goals and review templates in one place',
            'Cycle progress and calibration for HR',
          ]}
          visual={<ReviewMock />}
          visualFirst
          last
        />
        <Capabilities productName="Munaxa Work" items={capabilities} shaded />
        <SecurityStrip
          title="Salary data deserves enterprise-grade protection."
          text="One Munaxa sign-in with sessions that end the moment you sign out, role-based access to every record, each company's data kept apart from every other, and encryption in transit and at rest."
        />
        <Faq title="Questions HR teams ask us." items={copy.faqs} />
        <DemoBand product="work" title={copy.demoTitle} sub={copy.demoSub}>
          <DemoForm
            product="work"
            kind={site.workLaunchingSoon ? 'waitlist' : 'demo'}
            page="/work"
            namePlaceholder="Lina Nasser"
            emailPlaceholder="lina@company.com"
            organization={{ label: 'Company', placeholder: 'Company name' }}
            detail={{ label: 'Employees', placeholder: 'e.g. 350' }}
            submitLabel={copy.ctaLong}
            submitClassName={productTone.work.solid}
            note={copy.formNote}
            sentTitle={copy.sentTitle}
            sentBody={copy.sentBody}
          />
        </DemoBand>
      </main>
      <SiteFooter
        blurb={description}
        company={[
          { label: 'About Munaxa', href: '/about' },
          { label: 'Security', href: '/#security' },
          { label: 'Contact sales', href: '#demo' },
        ]}
      />
    </>
  );
}
