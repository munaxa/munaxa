import type { Metadata } from 'next';
import { InfoPage, ProseSections, type ProseSection } from '@/components/info-page';
import { JsonLd, infoPageJsonLd } from '@/components/json-ld';
import { pageMetadata } from '@/components/root-document';
import { site } from '@/lib/site';

const title = 'Munaxa School apps privacy policy';
const description =
  'What the Munaxa Parent, Student, Teacher and Driver apps collect, why, who processes it and your rights, under the Jordanian Personal Data Protection Law No. 24 of 2023.';
const updated = '29 December 2026';

export const metadata: Metadata = pageMetadata({
  title: `${title} | Munaxa`,
  description,
  path: '/privacy/school-app',
  image: { src: site.ogImage, width: 1200, height: 630, alt: 'Munaxa: School, Work and Docs' },
});

/*
 * The privacy policy the app stores ask for (Google Play User Data policy, App Store guideline
 * 5.1.1(i)) for the four Munaxa School apps: each app's You tab links here (munaxa-school
 * apps/mobile/lib/features/settings/you_items.dart). It describes what the apps actually do. Keep
 * it in step with them: a new permission, provider or kind of data means a change here, in the
 * Play Data safety form and in the App Store privacy labels. The School apps hold children's data,
 * so a lawyer checks this wording before it is relied on.
 */
const sections: ProseSection[] = [
  {
    id: 'who',
    heading: 'Who is responsible for your data',
    body: [
      'The Munaxa School apps are Munaxa Parent, Munaxa Student, Munaxa Teacher and Munaxa Driver. They are for the families, students and staff of schools that use Munaxa School. The school creates every account and decides what the apps are used for, so the school is the controller of the personal data in them.',
      'Munaxa Corporate ("Munaxa", "we") provides the apps and the service behind them, and processes the data only on the school’s instructions, under our agreement with the school. Our website has its own privacy policy at www.munaxa.com/privacy.',
    ],
  },
  {
    id: 'children',
    heading: 'Children',
    body: [
      'Munaxa Student is used by children, and Munaxa Parent shows information about children. The school is responsible for having the agreement of a parent or guardian where the law requires it before it gives a child an account.',
      'We collect from a child only what the school’s work needs. The apps show no advertising, contain no analytics or tracking tools, and never sell a child’s data or use it to build a profile for any other purpose.',
    ],
  },
  {
    id: 'what',
    heading: 'What the apps collect, and when',
    body: [
      [
        'Sign-in: a parent or student signs in with the username and password the school gave them. Teachers and drivers sign in with their Munaxa account, and can turn on two-step sign-in and passkeys. Passwords are checked once and never stored on the phone.',
        'Munaxa Driver: the bus’s location, only while the driver has started a trip and until the trip ends, including when the phone screen is off. A notification shows while the location is being shared. Families of children on that bus see where it is.',
        'Munaxa Parent: the child’s home on a map, only if you choose to set or move it, so the school can plan the bus route. The place search runs on your phone; what you type is not sent anywhere.',
        'What you write or add: messages, leave and other requests, meeting bookings and documents you choose to upload. Teachers add attendance, homework, marks and behaviour notes for their own classes.',
        'Notifications: a notification token from Google Firebase Cloud Messaging, so we can tell you about messages, absences and the bus. It is removed when you sign out.',
        'Security records: when and from which kind of phone you signed in, and the network address, so that misuse can be stopped.',
      ],
      'Fingerprint and face unlock, if you turn it on, are checked by your phone. Munaxa never receives them.',
      'The apps show what the school holds, such as timetables, attendance, homework, grades and fees. They do not collect contacts, messages, calendars or browsing history.',
    ],
  },
  {
    id: 'why',
    heading: 'Why it is used',
    body: [
      'Only to run the school services the school uses Munaxa School for, to keep accounts secure, and to meet legal obligations.',
    ],
  },
  {
    id: 'on-the-phone',
    heading: 'What stays on your phone',
    body: [
      'A sign-in token, kept in the phone’s secure storage, and your settings such as language and appearance. Signing out removes the token; uninstalling the app removes everything the app stored on the phone.',
    ],
  },
  {
    id: 'who-processes',
    heading: 'Who processes it for us',
    body: [
      [
        'Amazon Web Services, which hosts the Munaxa School service and its data in the European Union (Frankfurt), sends sign-in and password reset emails, and works out road paths for buses from the stops’ positions.',
        'Google Firebase Cloud Messaging, which delivers notifications to your phone.',
        'Munaxa’s own map service (maps.munaxa.com), which sends the maps in the apps. It receives the map area being shown, not who you are.',
      ],
      'The school’s authorized staff see the data their role allows. A teacher sees their own classes; a parent sees only their own children. We disclose data to others only where the law requires it.',
    ],
  },
  {
    id: 'retention',
    heading: 'How long it is kept',
    body: [
      'The school decides how long its records are kept. Some school records must be kept for the time the law sets, even after a student leaves. The bus’s location points are deleted after 30 days. Security records are kept for a short period.',
    ],
  },
  {
    id: 'security',
    heading: 'How it is protected',
    body: [
      'Everything the apps send and receive goes over encrypted connections (HTTPS). Each school’s data is kept apart from every other school’s.',
    ],
  },
  {
    id: 'rights',
    heading: 'Your rights, and deleting an account',
    body: [
      'Under the PDPL you can ask to see, correct or delete your personal data, or object to its use. A parent or guardian can do this for their child. Ask the school office first, because the school controls the accounts and records. You can also email us and we will pass your request to the school and help it answer.',
      `How to ask for an account to be deleted is explained at ${site.url}/delete-account, also linked from each app under You.`,
    ],
  },
  {
    id: 'changes',
    heading: 'Changes and contact',
    body: [
      'We update this policy when the apps change what they collect. The date at the top shows the latest version.',
      `Questions: ${site.contactEmail}. Munaxa Corporate, Hashemite Kingdom of Jordan.`,
    ],
  },
];

/* The same in Arabic: most people using the apps read Arabic. "Munaxa" stays in Latin letters. */
const arabic: { heading: string; body: string }[] = [
  {
    heading: 'من المسؤول عن بياناتك',
    body: 'تطبيقات Munaxa School هي Munaxa Parent وMunaxa Student وMunaxa Teacher وMunaxa Driver، وهي لأسر وطلاب وموظفي المدارس التي تستخدم Munaxa School. المدرسة تنشئ كل الحسابات وتحدد استخدامها، فهي المسؤولة عن البيانات الشخصية فيها. وتقدّم Munaxa التطبيقات والخدمة وتعالج البيانات بتعليمات المدرسة فقط.',
  },
  {
    heading: 'الأطفال',
    body: 'يستخدم الأطفال تطبيق Munaxa Student، ويعرض Munaxa Parent معلومات عن الأطفال. المدرسة مسؤولة عن الحصول على موافقة ولي الأمر حيث يفرض القانون ذلك قبل إنشاء حساب لطفل. لا نجمع من الطفل إلا ما يحتاجه عمل المدرسة، ولا إعلانات ولا أدوات تحليل أو تتبّع، ولا تُباع بيانات الطفل أبدًا.',
  },
  {
    heading: 'ما الذي تجمعه التطبيقات ومتى',
    body: 'تسجيل الدخول: ولي الأمر والطالب باسم المستخدم وكلمة المرور من المدرسة، والمعلم والسائق بحساب Munaxa مع إمكانية التحقق بخطوتين ومفاتيح المرور. لا تُحفظ كلمة المرور على الهاتف. Munaxa Driver: موقع الحافلة فقط بعد أن يبدأ السائق الرحلة وحتى ينهيها، حتى لو كانت الشاشة مطفأة، مع إشعار ظاهر طوال المشاركة، ويرى أهالي طلاب الحافلة مكانها. Munaxa Parent: موقع منزل الطفل على الخريطة فقط إذا اخترت تحديده، لتخطيط مسار الحافلة؛ والبحث في الخريطة يتم على هاتفك ولا يُرسل ما تكتبه. ما تكتبه أو ترفعه من رسائل وطلبات وحجوزات ومستندات، وما يضيفه المعلم لصفوفه من حضور وواجبات وعلامات وملاحظات سلوك. رمز إشعارات من Google Firebase ويُحذف عند تسجيل الخروج. سجلات أمان: وقت تسجيل الدخول ونوع الهاتف وعنوان الشبكة. البصمة والوجه يتحقق منهما هاتفك ولا تصل إلى Munaxa.',
  },
  {
    heading: 'لماذا تُستخدم ومن يعالجها',
    body: 'فقط لتشغيل خدمات المدرسة وحماية الحسابات والالتزامات القانونية. Amazon Web Services لاستضافة الخدمة وبياناتها في الاتحاد الأوروبي (فرانكفورت) ولإرسال رسائل البريد ولحساب طرق الحافلات من مواقع المحطات، وGoogle Firebase لإيصال الإشعارات، وخدمة خرائط Munaxa الخاصة (maps.munaxa.com) التي لا تعرف هويتك. يرى موظفو المدرسة المخوّلون ما تسمح به أدوارهم، ويرى ولي الأمر أبناءه فقط.',
  },
  {
    heading: 'مدة الحفظ والحماية',
    body: 'تحدد المدرسة مدة حفظ سجلاتها، ويُحفظ بعضها للمدة التي يفرضها القانون حتى بعد مغادرة الطالب. تُحذف نقاط موقع الحافلة بعد 30 يومًا. كل الاتصالات مشفّرة، وبيانات كل مدرسة منفصلة عن غيرها. تسجيل الخروج أو حذف التطبيق يزيل ما خزّنه على هاتفك.',
  },
  {
    heading: 'حقوقك وحذف الحساب',
    body: `وفق قانون حماية البيانات الشخصية الأردني رقم 24 لسنة 2023 يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها أو الاعتراض على استخدامها، ويمكن لولي الأمر فعل ذلك عن طفله. اطلب ذلك من إدارة المدرسة أولًا، أو راسلنا على ${site.contactEmail}. طريقة طلب حذف الحساب في ${site.url}/delete-account.`,
  },
];

export default function SchoolAppPrivacyPage() {
  return (
    <InfoPage
      eyebrow="Legal"
      title={title}
      updated={updated}
      intro="This policy explains what the Munaxa Parent, Student, Teacher and Driver apps for Android and iPhone collect, why, who processes it and the rights you have over it."
    >
      <JsonLd
        data={infoPageJsonLd({
          type: 'WebPage',
          name: title,
          description,
          path: '/privacy/school-app',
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
          سياسة الخصوصية لتطبيقات Munaxa School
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
