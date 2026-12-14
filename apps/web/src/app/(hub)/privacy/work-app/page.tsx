import type { Metadata } from 'next';
import { InfoPage, ProseSections, type ProseSection } from '@/components/info-page';
import { JsonLd, infoPageJsonLd } from '@/components/json-ld';
import { pageMetadata } from '@/components/root-document';
import { site } from '@/lib/site';

const title = 'Munaxa Work app privacy policy';
const description =
  'What the Munaxa Work app for Android and iPhone collects, why, who processes it and your rights, under the Jordanian Personal Data Protection Law No. 24 of 2023.';
const updated = '14 December 2026';

export const metadata: Metadata = pageMetadata({
  title: `${title} | Munaxa`,
  description,
  path: '/privacy/work-app',
  image: { src: site.ogImage, width: 1200, height: 630, alt: 'Munaxa: School, Work and Docs' },
});

/*
 * The privacy policy the app stores ask for (Google Play User Data policy, App Store guideline
 * 5.1.1(i)): both store listings and the app's Me screen link here (munaxa-work ADR-0101). It
 * describes what the Munaxa Work mobile app actually does. Keep it in step with the app: a new
 * permission, provider or kind of data means a change here, in the Play Data safety form, in the
 * App Store privacy labels and in apps/mobile/ios/Runner/PrivacyInfo.xcprivacy.
 */
const sections: ProseSection[] = [
  {
    id: 'who',
    heading: 'Who is responsible for your data',
    body: [
      'The Munaxa Work app is for employees of companies that use Munaxa Work for HR, attendance and payroll. Your employer creates your account and decides what the app is used for, so your employer is the controller of your personal data in it.',
      'Munaxa Corporate ("Munaxa", "we") provides the app and the service behind it, and processes your data only on your employer’s instructions, under our agreement with them. This policy explains what the app does with your data. Our website has its own privacy policy at www.munaxa.com/privacy.',
    ],
  },
  {
    id: 'what',
    heading: 'What the app collects, and when',
    body: [
      [
        'Sign-in: your work email or your organization and employee number, and your password, sent once to Munaxa’s sign-in service to check them. The password is never stored on your phone. If you turn on two-step sign-in, the codes you type are checked the same way.',
        'Your location, only at the moment you tap to clock in or out, and only while the app is open. It is never read in the background. If your employer has set work sites, the punch is checked against them and only the site’s name is kept with it; otherwise a rounded location is kept with the punch as part of your attendance record. You can refuse location in your phone’s settings; your employer may then not accept a punch from the app.',
        'Photos and files, only when you choose to add a document to a request, such as a sick note. The camera opens only when you tap "Take a photo".',
        'What you write in requests: leave, overtime, reimbursements, letters and requests to fix a missed punch.',
        'Notifications: on Android, a notification token from Google Firebase Cloud Messaging, so that we can tell you when a request changes or waits for you. It is removed when you sign out.',
        'Security records: when and from which kind of phone you signed in, and the network address, so that you can see where you are signed in and so that misuse can be stopped.',
      ],
      'Fingerprint and face unlock, if you turn it on, are checked by your phone. Munaxa never receives them.',
      'The app shows you what your employer holds about you, such as your profile, leave balances, attendance and payslips. It does not collect contacts, messages, calendars or browsing history.',
    ],
  },
  {
    id: 'why',
    heading: 'Why it is used',
    body: [
      'Only to run the HR, attendance, leave and payroll services your employer uses Munaxa Work for, to keep your account secure, and to meet legal obligations. The app shows no advertising, contains no analytics or tracking tools, and your data is never sold or used to build advertising profiles.',
    ],
  },
  {
    id: 'on-the-phone',
    heading: 'What stays on your phone',
    body: [
      'A sign-in token, kept in the phone’s secure storage (Android Keystore or iPhone Keychain) and not included in backups, and your settings such as language and appearance. Signing out removes the token; uninstalling the app removes everything the app stored on the phone.',
    ],
  },
  {
    id: 'who-processes',
    heading: 'Who processes it for us',
    body: [
      [
        'Amazon Web Services, which hosts the Munaxa Work service and its data in the European Union (Frankfurt), and sends sign-in and password reset emails.',
        'Google Firebase Cloud Messaging, which delivers notifications to your phone.',
        'Munaxa’s own map service (maps.munaxa.com), which sends the map shown on the clock-in card. It receives the map area being shown, not who you are.',
      ],
      'Your employer’s authorized staff, such as HR and your manager, see the data their role allows. We disclose data to others only where the law requires it.',
    ],
  },
  {
    id: 'retention',
    heading: 'How long it is kept',
    body: [
      'Your employer decides how long your records are kept. Some records, such as attendance, leave, payroll, tax and social security records, must be kept for the time the law sets, even after you leave. Security records are kept for a short period.',
    ],
  },
  {
    id: 'security',
    heading: 'How it is protected',
    body: [
      'Everything the app sends and receives goes over encrypted connections (HTTPS). Payslips are kept out of screen recordings and the recent apps view. Each employer’s data is kept apart from every other employer’s.',
    ],
  },
  {
    id: 'rights',
    heading: 'Your rights, and deleting your account',
    body: [
      'Under the PDPL you can ask to see, correct or delete your personal data, or object to its use. Ask your employer’s HR team first, because they control your account and records. You can also email us and we will pass your request to your employer and help them answer it.',
      `How to ask for your account to be deleted is explained at ${site.url}/delete-account, also linked from the app under Me.`,
    ],
  },
  {
    id: 'children',
    heading: 'Children',
    body: ['The app is for employees and is not directed at children under 18.'],
  },
  {
    id: 'changes',
    heading: 'Changes and contact',
    body: [
      'We update this policy when the app changes what it collects. The date at the top shows the latest version.',
      `Questions: ${site.contactEmail}. Munaxa Corporate, Hashemite Kingdom of Jordan.`,
    ],
  },
];

/* The same in Arabic: most people using the app read Arabic. "Munaxa" stays in Latin letters. */
const arabic: { heading: string; body: string }[] = [
  {
    heading: 'من المسؤول عن بياناتك',
    body: 'تطبيق Munaxa Work مخصص لموظفي الشركات التي تستخدم Munaxa Work للموارد البشرية والحضور والرواتب. جهة عملك تنشئ حسابك وتحدد استخدامه، فهي المسؤولة عن بياناتك الشخصية فيه. وتقدّم Munaxa التطبيق والخدمة وتعالج بياناتك بتعليمات جهة عملك فقط.',
  },
  {
    heading: 'ما الذي يجمعه التطبيق ومتى',
    body: 'عند تسجيل الدخول: بريدك الوظيفي أو جهة عملك ورقمك الوظيفي، وكلمة المرور التي تُرسل مرة واحدة للتحقق ولا تُحفظ على هاتفك. موقعك: فقط لحظة الضغط لتسجيل الحضور أو الانصراف وعندما يكون التطبيق مفتوحًا، ولا يُقرأ في الخلفية أبدًا؛ إذا حددت جهة عملك مواقع عمل يُحفظ اسم الموقع فقط، وإلا يُحفظ موقع تقريبي مع البصمة ضمن سجل حضورك. الصور والملفات: فقط عندما تختار إرفاق مستند بطلب مثل التقرير الطبي. ما تكتبه في الطلبات. على Android رمز إشعارات من Google Firebase لإبلاغك بطلباتك ويُحذف عند تسجيل الخروج. سجلات أمان: وقت تسجيل الدخول ونوع الهاتف وعنوان الشبكة. البصمة والوجه يتحقق منهما هاتفك ولا تصل إلى Munaxa.',
  },
  {
    heading: 'لماذا تُستخدم',
    body: 'فقط لتشغيل خدمات الموارد البشرية والحضور والإجازات والرواتب التي تستخدمها جهة عملك، ولحماية حسابك، وللالتزامات القانونية. لا إعلانات ولا أدوات تحليل أو تتبّع، ولا تُباع بياناتك أبدًا.',
  },
  {
    heading: 'من يعالجها نيابةً عنا',
    body: 'Amazon Web Services لاستضافة الخدمة وبياناتها في الاتحاد الأوروبي (فرانكفورت) ولإرسال رسائل البريد الخاصة بتسجيل الدخول، وGoogle Firebase لإيصال الإشعارات، وخدمة خرائط Munaxa الخاصة (maps.munaxa.com) التي لا تعرف هويتك. يرى موظفو جهة عملك المخوّلون، مثل الموارد البشرية ومديرك، ما تسمح به أدوارهم.',
  },
  {
    heading: 'مدة الحفظ والحماية',
    body: 'تحدد جهة عملك مدة حفظ سجلاتك، ويُحفظ بعضها للمدة التي يفرضها القانون حتى بعد مغادرتك، مثل سجلات الحضور والإجازات والرواتب والضرائب والضمان الاجتماعي. كل الاتصالات مشفّرة، وقسائم الراتب محمية من تسجيل الشاشة. تسجيل الخروج أو حذف التطبيق يزيل ما خزّنه على هاتفك.',
  },
  {
    heading: 'حقوقك وحذف حسابك',
    body: `وفق قانون حماية البيانات الشخصية الأردني رقم 24 لسنة 2023 يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها أو الاعتراض على استخدامها. اطلب ذلك من الموارد البشرية في جهة عملك أولًا، أو راسلنا على ${site.contactEmail}. طريقة طلب حذف الحساب في ${site.url}/delete-account. التطبيق غير موجّه لمن هم دون 18 عامًا.`,
  },
];

export default function WorkAppPrivacyPage() {
  return (
    <InfoPage
      eyebrow="Legal"
      title={title}
      updated={updated}
      intro="This policy explains what the Munaxa Work app for Android and iPhone collects, why, who processes it and the rights you have over it."
    >
      <JsonLd
        data={infoPageJsonLd({
          type: 'WebPage',
          name: title,
          description,
          path: '/privacy/work-app',
        })}
      />
      <ProseSections sections={sections} />
      <section
        id="arabic"
        lang="ar"
        dir="rtl"
        className="mt-16 flex scroll-mt-24 flex-col gap-8 border-t border-foreground/10 pt-12"
      >
        <h2 className="font-display text-2xl leading-snug font-semibold">
          سياسة الخصوصية لتطبيق Munaxa Work
        </h2>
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
