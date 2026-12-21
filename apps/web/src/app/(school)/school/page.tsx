import type { Metadata } from 'next';
import { anchor } from '@/lib/anchor';
import { Phone } from '@/components/bold/chrome';
import { ProductPage } from '@/components/bold/product-page';
import { DemoForm } from '@/components/demo-form';
import { JsonLd, productJsonLd } from '@/components/json-ld';
import { pageMetadata } from '@/components/root-document';
import { productTone } from '@/lib/products';

const description =
  'Munaxa School is a school management system for K-12 schools and school groups, with admissions, timetabling, attendance, grades, fees and apps for parents, teachers and bus drivers, in Arabic and English.';

export const metadata: Metadata = pageMetadata({
  title: 'Munaxa School: School management system for K-12',
  description,
  path: '/school',
  image: {
    src: '/shots/school-dashboard.png',
    width: 1600,
    height: 1000,
    alt: 'Munaxa School dashboard',
  },
});

const features = [
  {
    t: 'A timetable that solves itself',
    d: 'Lessons placed against teacher availability, rooms and class loads; conflicts found and fixed.',
  },
  {
    t: 'Register to report card',
    d: 'Attendance in seconds from the teacher app, one gradebook, report cards built for you.',
  },
  {
    t: 'Fees and finance',
    d: 'Fee plans, invoices, payments and balances, from the day a student joins.',
  },
  { t: 'Admissions', d: 'Applications, assessments and offers that become enrolment.' },
  {
    t: 'Live bus tracking',
    d: 'Drivers share the bus position from the Munaxa Driver app; parents see it coming.',
  },
  { t: 'Privacy mode', d: 'Hide fees and balances with one click when a screen is shared.' },
];

const included = [
  { t: 'Student and staff records', d: 'One profile per person, year to year.' },
  { t: 'Announcements', d: 'School, grade or section messages.' },
  { t: 'Reports', d: 'Attendance, academic and finance exports.' },
  { t: 'School groups', d: 'Several schools under one group.' },
  { t: 'Classroom and Teams', d: 'Links into Google Classroom and Microsoft Teams.' },
  { t: 'Roles', d: 'Teachers, coordinators, finance and admins.' },
  { t: 'Report cards', d: 'Built from the same gradebook.' },
  { t: 'Two languages', d: 'Arabic and English, right-to-left.' },
];

const faqs = [
  {
    q: 'Is it a learning management system?',
    a: 'No. Munaxa School runs the school: people, timetables, attendance, grades, fees and communication. For lessons it links into Google Classroom or Microsoft Teams, so teachers keep the tools they already use.',
  },
  {
    q: 'Does it work fully in Arabic?',
    a: 'Yes. Every screen is in Arabic and English, with proper right-to-left layout. Each person chooses their language.',
  },
  {
    q: 'Which apps are there?',
    a: 'A parent app, a teacher app and the Munaxa Driver app for school buses.',
  },
  {
    q: 'Do we need other Munaxa products?',
    a: 'No. Munaxa School is sold and runs on its own. It does not depend on Munaxa Work or Munaxa Docs.',
  },
];

const apps = [
  { t: 'Parent app', d: 'Attendance, grades, messages, fees and the live bus.' },
  { t: 'Teacher app', d: 'Take attendance and enter grades from the classroom.' },
  { t: 'Munaxa Driver', d: 'Shares the bus position while on a trip, and stops after.' },
];

export default function SchoolPage() {
  return (
    <>
      <JsonLd
        data={productJsonLd({
          name: 'Munaxa School',
          category: 'School management system',
          description,
          path: '/school',
          image: '/shots/school-dashboard.png',
          faqs,
        })}
      />
      <ProductPage
        product="school"
        links={[
          { label: 'Features', href: anchor('features') },
          { label: 'Families', href: '#families' },
          { label: 'Apps', href: '#apps' },
          { label: 'Security', href: '#security' },
          { label: 'FAQ', href: '#faq' },
        ]}
        kicker="K-12 school management"
        title={['Run your whole school', 'from one system.']}
        lead="Admissions, timetables, attendance, grades, fees and communication with families, in Arabic and English, with apps for parents, teachers and bus drivers."
        cards={[
          {
            label: 'Attendance · Grade 7-B',
            value: '27 / 29',
            note: 'Parents of absent students told',
            ok: true,
          },
          { label: 'School bus 7', value: 'On the way', note: 'Live for parents' },
        ]}
        featuresTitle="Less time on admin. More time on teaching."
        features={features}
        included={included}
        securityTitle="Student records deserve enterprise-grade protection."
        securityPart="Teachers, finance and admins each see only their part."
        faqWho="schools"
        faqs={faqs}
        endTitle="See Munaxa School with your own classes."
        endText="Tell us about your school. We reply within one working day, Sunday to Thursday, and in 30 minutes we set up a class, a timetable and a fee plan with your data."
        form={
          <DemoForm
            product="school"
            page="/school"
            namePlaceholder="Sally Haj"
            emailPlaceholder="sally@school.edu.jo"
            organization={{ label: 'School', placeholder: 'School name' }}
            detail={{ label: 'Students', placeholder: 'e.g. 600' }}
            submitLabel="Book a 30-minute walk-through"
            submitClassName={productTone.school.solid}
            note="We reply within one working day, Sunday to Thursday."
            sentTitle="Request received."
            sentBody="We’ll reply within one working day, Sunday to Thursday, to agree a time for your walk-through."
          />
        }
      >
        <section id="families" className="sec proof">
          <div className="w apps">
            <div className="phones" style={{ justifyContent: 'flex-start' }}>
              <Phone
                src="/screens/iphone/school-parent-bus.webp"
                alt="Munaxa School parent app: Bus 7 on the map of Amman, on its way to the family’s stop"
              />
              <Phone
                src="/screens/iphone/school-parent-bus-ar.webp"
                alt="The same parent app screen in Arabic"
                className="up"
              />
            </div>
            <div>
              <div className="ey">For families</div>
              <h2 className="h2 m d">Parents see what they need, as it happens.</h2>
              <p className="sub">
                Attendance, grades, messages, fees and where the school bus is, in the parent app,
                in Arabic or English.
              </p>
            </div>
          </div>
        </section>
        <section id="apps" className="sec">
          <div className="w">
            <div className="ey">Apps</div>
            <h2 className="h2 m d">Three apps, one school record.</h2>
            <div className="feat" style={{ marginTop: 40 }}>
              {apps.map((a, i) => (
                <div key={a.t} className={`fe${i === 2 ? ' dk' : ''}`}>
                  <h3 className="d">{a.t}</h3>
                  <p>{a.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ProductPage>
    </>
  );
}
