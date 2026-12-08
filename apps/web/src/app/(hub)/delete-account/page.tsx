import type { Metadata } from 'next';
import { InfoPage, ProseSections, type ProseSection } from '@/components/info-page';
import { JsonLd, infoPageJsonLd } from '@/components/json-ld';
import { pageMetadata } from '@/components/root-document';
import { site } from '@/lib/site';

const title = 'Delete your Munaxa account';
const description =
  'How to ask for your Munaxa Work, Munaxa School or Munaxa Docs account and its personal data to be deleted, when the account was created by your employer or school.';
const updated = '8 December 2026';

export const metadata: Metadata = pageMetadata({
  title: `${title} | Munaxa`,
  description,
  path: '/delete-account',
  image: { src: site.ogImage, width: 1200, height: 630, alt: 'Munaxa: School, Work and Docs' },
});

/*
 * The account deletion page app stores ask for (Google Play User Data policy, "app account
 * deletion"): the Munaxa Work app links here from its Me screen. Accounts in Munaxa products are
 * created and controlled by the customer organization (the employer or school), so the page explains
 * how to ask, and that records the law requires the organization to keep stay with it for that time.
 * Keep it in step with the products: a self-service delete would change sections 2 and 3.
 */
const sections: ProseSection[] = [
  {
    id: 'whose-account',
    heading: 'Your account belongs to your organization',
    body: [
      'You do not create an account in Munaxa Work, Munaxa School or Munaxa Docs yourself. Your employer, school or organization creates it for you and decides who can use it. That is why the apps have no button that deletes the account at once: the organization that holds your records must agree and keep what the law requires.',
    ],
  },
  {
    id: 'how-to-ask',
    heading: 'How to ask for deletion',
    body: [
      [
        'If you still work or study there: ask your HR team, school office or administrator to close your account. They can stop your sign-in at once.',
        `If you have left, or your organization does not answer: email ${site.contactEmail} with the subject "Delete my account". Write from the email address on the account, or give your full name, your organization's name and your employee or student number, so we can find the right account.`,
      ],
      'We confirm the request with your organization, because it controls the account and its records. We may ask you to confirm your identity. Making a request is free of charge, and we answer within the period the Jordanian Personal Data Protection Law No. 24 of 2023 sets.',
    ],
  },
  {
    id: 'what-is-deleted',
    heading: 'What is deleted, and what is kept',
    body: [
      'When your account is closed you can no longer sign in, and your phone stops receiving notifications. Your personal details, your photo, the documents you uploaded and the locations stored with your clock-ins are deleted when your organization no longer needs them.',
      'Some records must be kept by law for a set time, even after you leave, for example payroll, tax, social security, attendance and leave records, or school records. Your organization keeps those for the period the law requires and then deletes them. During that time they are used for nothing else.',
      'On your phone, uninstalling the app removes everything the app stored on it.',
    ],
  },
  {
    id: 'contact',
    heading: 'Questions',
    body: [
      `Email ${site.contactEmail}. Our privacy policy at ${site.url}/privacy explains your other rights.`,
      'Munaxa Corporate, Hashemite Kingdom of Jordan.',
    ],
  },
];

/* The same in Arabic: most people using the apps read Arabic. "Munaxa" stays in Latin letters. */
const arabic: { heading: string; body: string }[] = [
  {
    heading: 'حسابك تملكه جهة عملك',
    body: 'لا تنشئ حسابك في Munaxa Work أو Munaxa School أو Munaxa Docs بنفسك، بل تنشئه جهة عملك أو مدرستك وهي التي تتحكم فيه. لذلك لا يوجد في التطبيق زر يحذف الحساب مباشرة.',
  },
  {
    heading: 'كيف تطلب الحذف',
    body: `إذا كنت ما زلت تعمل أو تدرس هناك: اطلب من الموارد البشرية أو إدارة المدرسة إغلاق حسابك. إذا غادرت أو لم يصلك رد: أرسل بريدًا إلى ${site.contactEmail} بعنوان "Delete my account" من البريد المسجل في الحساب، أو اذكر اسمك الكامل واسم جهة عملك ورقمك الوظيفي أو رقم الطالب. نتحقق من الطلب مع جهة عملك، ونرد ضمن المدة التي يحددها قانون حماية البيانات الشخصية الأردني رقم 24 لسنة 2023.`,
  },
  {
    heading: 'ما الذي يُحذف وما الذي يُحفظ',
    body: 'عند إغلاق الحساب لا يمكنك تسجيل الدخول وتتوقف الإشعارات. تُحذف بياناتك الشخصية وصورتك ومستنداتك ومواقع تسجيل الحضور عندما لا تحتاجها جهة عملك. أما السجلات التي يفرض القانون حفظها، مثل الرواتب والضرائب والضمان الاجتماعي والحضور والإجازات أو السجلات المدرسية، فتحفظها جهة عملك للمدة القانونية ثم تحذفها. حذف التطبيق من هاتفك يزيل كل ما خزّنه عليه.',
  },
];

export default function DeleteAccountPage() {
  return (
    <InfoPage
      eyebrow="Legal"
      title={title}
      updated={updated}
      intro="This page is for people who use the Munaxa Work app or another Munaxa product through their employer or school, and want their account and personal data deleted."
    >
      <JsonLd
        data={infoPageJsonLd({
          type: 'WebPage',
          name: title,
          description,
          path: '/delete-account',
        })}
      />
      <ProseSections sections={sections} />
      <section
        id="arabic"
        lang="ar"
        dir="rtl"
        className="mt-16 flex scroll-mt-24 flex-col gap-8 border-t border-foreground/10 pt-12"
      >
        <h2 className="font-display text-2xl leading-snug font-semibold">حذف حسابك في Munaxa</h2>
        {arabic.map((a) => (
          <div key={a.heading}>
            <h3 className="text-lg font-semibold">{a.heading}</h3>
            <p className="mt-3 text-base leading-relaxed text-neutral-700">{a.body}</p>
          </div>
        ))}
      </section>
    </InfoPage>
  );
}
