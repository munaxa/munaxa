import type { Metadata } from 'next';
import { InfoPage, ProseSections, type ProseSection } from '@/components/info-page';
import { JsonLd, infoPageJsonLd } from '@/components/json-ld';
import { pageMetadata } from '@/components/root-document';
import { site } from '@/lib/site';

const title = 'Munaxa School apps privacy policy';
const description =
  'What the Munaxa Parent, Student, Teacher and Driver apps collect, why, who processes it and your rights, under the Jordanian Personal Data Protection Law No. 24 of 2023.';
const updated = '30 December 2026';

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
 * checked against the PDPL on 30 December 2026.
 */
const sections: ProseSection[] = [
  {
    id: 'who',
    heading: 'Who is responsible for your data',
    body: [
      'The Munaxa School apps are Munaxa Parent, Munaxa Student, Munaxa Teacher and Munaxa Driver. They are for the families, students and staff of schools that use Munaxa School. The school creates every account and decides what the apps are used for, so the school is the controller of the personal data in them under the Jordanian Personal Data Protection Law No. 24 of 2023 (the PDPL).',
      'Munaxa Corporate ("Munaxa", "we") provides the apps and the service behind them as the school’s processor: we process the data only on the school’s instructions, for the purposes and time the school sets, under our agreement with the school, and keep it confidential. Our website has its own privacy policy at www.munaxa.com/privacy.',
    ],
  },
  {
    id: 'children',
    heading: 'Children',
    body: [
      'Munaxa Student is used by children, and Munaxa Parent shows information about children. Under the PDPL, the personal data of a person who does not yet have full legal capacity (in Jordan, anyone under 18) may only be processed with the consent of a parent or legal guardian. The school is responsible for getting that consent, in writing or electronically, before it gives a child an account, and a parent or guardian can withdraw it at any time through the school.',
      'We collect from a child only what the school’s work needs. The apps show no advertising, contain no analytics or tracking tools, and never sell a child’s data or use it to build a profile for any other purpose.',
    ],
  },
  {
    id: 'what',
    heading: 'What the apps collect, and when',
    body: [
      'Processing starts when the school creates your account, or, for the features below that you choose to use, when you first use them.',
      [
        'Sign-in: a parent or student signs in with the username and password the school gave them. Teachers and drivers sign in with their Munaxa account, and can add passkeys. Passwords are checked when you sign in and are never stored on the phone.',
        'Munaxa Driver: the bus’s location, only while the driver has started a trip and until the trip ends, including when the phone screen is off. A notification shows while the location is being shared. Families of children on that bus see where it is.',
        'Munaxa Parent: the child’s home on a map, only if you choose to set or move it, so the school can plan the bus route. The school checks and approves every home you send or change before the bus uses it. The place search runs on your phone; what you type is not sent anywhere.',
        'What you write or add: messages, leave and other requests, meeting bookings and documents you choose to upload. Teachers add attendance, homework, marks and behaviour notes for their own classes.',
        'Notifications: a notification token from Google Firebase Cloud Messaging, so we can tell you about messages, absences and the bus. It is removed when you sign out.',
        'Security records: when you signed in, the kind of phone or browser, and the network address, and a log of changes made in the school’s records, so that misuse can be found and stopped.',
      ],
      'Fingerprint and face unlock, if you turn it on, are checked by your phone. Munaxa never receives them.',
      'The apps show what the school holds, such as timetables, attendance, homework, grades and fees. They do not collect contacts, messages, calendars or browsing history.',
    ],
  },
  {
    id: 'why',
    heading: 'Why it is used',
    body: [
      'Only to run the school services the school uses Munaxa School for (teaching, attendance, communication with families, fees and the school bus), to keep accounts secure, and to meet legal obligations. The school does this on the basis of the consent it collects, or where the law allows processing without consent.',
      'No profiling and no automated decisions: the apps do not analyse you or your child to predict behaviour, and no decision about anyone is made by a computer on its own.',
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
        'Amazon Web Services, which hosts the Munaxa School service and its data in the European Union (Frankfurt, Germany), sends sign-in and password reset emails, and works out road paths for buses from the stops’ positions.',
        'Google Firebase Cloud Messaging, which delivers notifications to your phone.',
        'Munaxa’s own map service (maps.munaxa.com), which sends the maps in the apps. It receives the map area being shown, not who you are.',
      ],
      'The school’s authorized staff see the data their role allows. A teacher sees their own classes; a parent sees only their own children. We disclose data to others only where the law requires it.',
    ],
  },
  {
    id: 'outside-jordan',
    heading: 'Data kept outside Jordan',
    body: [
      'The service and its data are hosted in the European Union, where the General Data Protection Regulation gives a level of protection at least as high as the PDPL, as the PDPL requires before data leaves the Kingdom. Notifications pass through Google’s servers, which may be outside Jordan and the European Union; only the notification token and the text of the notification are sent to them.',
    ],
  },
  {
    id: 'retention',
    heading: 'How long it is kept',
    body: [
      [
        'The bus’s location points: deleted after 30 days.',
        'Notification token: until you sign out.',
        'Sign-in records: until that sign-in ends or expires.',
        'School records, messages, documents and the change log: for as long as the school keeps them for its work. Some school records must be kept for the time the law sets, even after a student leaves.',
        'When a school stops using Munaxa School, its data can be exported for 90 days and is then deleted within 30 more days, and from backups within 35 days after that.',
      ],
      'We do not keep personal data after the purpose it was collected for is done, unless the law requires it.',
    ],
  },
  {
    id: 'security',
    heading: 'How it is protected',
    body: [
      'Everything the apps send and receive goes over encrypted connections (HTTPS), and the data is stored encrypted. Passwords and sign-in tokens are stored only in a scrambled form that cannot be read back. Each school’s data is kept apart from every other school’s, and staff see only what their role allows.',
      'If a breach ever puts your data at serious risk, we tell the school at once so that you and the Personal Data Protection Unit are told within the times the law sets (24 hours for you and 72 hours for the Unit after it is found).',
    ],
  },
  {
    id: 'rights',
    heading: 'Your rights, and deleting an account',
    body: [
      [
        'Know what data is held about you, see it and get a copy.',
        'Withdraw your consent.',
        'Correct, complete or update your data.',
        'Limit its use to a specific scope.',
        'Have it deleted or hidden.',
        'Object to its use.',
        'Have a copy sent to another organisation.',
        'Be told if a breach affects your data.',
      ],
      'A parent or guardian can do this for their child. Using these rights costs nothing and has no effect on your account or the child’s place at school. Ask the school office first, because the school controls the accounts and records. You can also email us and we will pass your request to the school and help it answer.',
      'If you are not satisfied with the answer, you can complain to the Personal Data Protection Unit at the Ministry of Digital Economy and Entrepreneurship.',
      `How to ask for an account to be deleted is explained at ${site.url}/delete-account, also linked from each app under You.`,
    ],
  },
  {
    id: 'changes',
    heading: 'Changes and contact',
    body: [
      'We update this policy when the apps change what they collect, and the school asks for new consent where a change needs it. The date at the top shows the latest version.',
      `Questions: ${site.contactEmail}. Munaxa Corporate, Hashemite Kingdom of Jordan.`,
    ],
  },
];

/* The same in Arabic: most people using the apps read Arabic. "Munaxa" stays in Latin letters. */
const arabic: { heading: string; body: string }[] = [
  {
    heading: 'من المسؤول عن بياناتك',
    body: 'تطبيقات Munaxa School هي Munaxa Parent وMunaxa Student وMunaxa Teacher وMunaxa Driver، وهي لأسر وطلاب وموظفي المدارس التي تستخدم Munaxa School. المدرسة تنشئ كل الحسابات وتحدد استخدامها، فهي المسؤول عن البيانات الشخصية فيها وفق قانون حماية البيانات الشخصية الأردني رقم 24 لسنة 2023. وتقدّم Munaxa التطبيقات والخدمة بصفتها معالجًا للبيانات: تعالجها بتعليمات المدرسة فقط وللغرض والمدة التي تحددها المدرسة، وتحافظ على سريتها.',
  },
  {
    heading: 'الأطفال',
    body: 'يستخدم الأطفال تطبيق Munaxa Student، ويعرض Munaxa Parent معلومات عن الأطفال. وفق القانون لا تجوز معالجة بيانات من لم تكتمل أهليته القانونية (في الأردن من هو دون 18 سنة) إلا بموافقة ولي الأمر أو الوصي، والمدرسة مسؤولة عن الحصول على هذه الموافقة خطيًا أو إلكترونيًا قبل إنشاء حساب للطفل، ويمكن لولي الأمر سحبها في أي وقت عن طريق المدرسة. لا نجمع من الطفل إلا ما يحتاجه عمل المدرسة، ولا إعلانات ولا أدوات تحليل أو تتبّع، ولا تُباع بيانات الطفل أبدًا ولا يُبنى عنه ملف تعريفي.',
  },
  {
    heading: 'ما الذي تجمعه التطبيقات ومتى',
    body: 'تبدأ المعالجة عند إنشاء المدرسة لحسابك، أو عند أول استخدام لميزة تختارها. تسجيل الدخول: ولي الأمر والطالب باسم المستخدم وكلمة المرور من المدرسة، والمعلم والسائق بحساب Munaxa مع إمكانية إضافة مفاتيح المرور. لا تُحفظ كلمة المرور على الهاتف. Munaxa Driver: موقع الحافلة فقط بعد أن يبدأ السائق الرحلة وحتى ينهيها، حتى لو كانت الشاشة مطفأة، مع إشعار ظاهر طوال المشاركة، ويرى أهالي طلاب الحافلة مكانها. Munaxa Parent: موقع منزل الطفل على الخريطة فقط إذا اخترت تحديده، لتخطيط مسار الحافلة، وتراجع المدرسة كل موقع ترسله أو تغيّره وتوافق عليه قبل أن تستخدمه الحافلة؛ والبحث في الخريطة يتم على هاتفك ولا يُرسل ما تكتبه. ما تكتبه أو ترفعه من رسائل وطلبات وحجوزات ومستندات، وما يضيفه المعلم لصفوفه من حضور وواجبات وعلامات وملاحظات سلوك. رمز إشعارات من Google Firebase ويُحذف عند تسجيل الخروج. سجلات أمان: وقت تسجيل الدخول ونوع الجهاز وعنوان الشبكة، وسجل بالتغييرات على سجلات المدرسة. البصمة والوجه يتحقق منهما هاتفك ولا تصل إلى Munaxa.',
  },
  {
    heading: 'لماذا تُستخدم',
    body: 'فقط لتشغيل خدمات المدرسة (التعليم والحضور والتواصل مع الأسر والرسوم والحافلة) وحماية الحسابات والالتزامات القانونية، بناءً على الموافقة التي تجمعها المدرسة أو حيث يسمح القانون بالمعالجة دون موافقة. لا يوجد تنميط ولا قرارات آلية: لا تحلل التطبيقات سلوكك أو سلوك طفلك، ولا يتخذ الحاسوب وحده أي قرار بشأن أحد.',
  },
  {
    heading: 'من يعالجها ونقلها خارج الأردن',
    body: 'Amazon Web Services لاستضافة الخدمة وبياناتها في الاتحاد الأوروبي (فرانكفورت، ألمانيا) ولإرسال رسائل البريد ولحساب طرق الحافلات من مواقع المحطات، وGoogle Firebase لإيصال الإشعارات، وخدمة خرائط Munaxa الخاصة (maps.munaxa.com) التي لا تعرف هويتك. يحمي النظام الأوروبي العام لحماية البيانات البيانات بمستوى لا يقل عن القانون الأردني، كما يشترط القانون قبل نقل البيانات خارج المملكة. تمر الإشعارات عبر خوادم Google التي قد تكون خارج الأردن والاتحاد الأوروبي، ولا يُرسل إليها إلا رمز الإشعار ونصه. يرى موظفو المدرسة المخوّلون ما تسمح به أدوارهم، ويرى ولي الأمر أبناءه فقط، ولا نفصح عن البيانات لغيرهم إلا حيث يفرض القانون.',
  },
  {
    heading: 'مدة الحفظ والحماية',
    body: 'نقاط موقع الحافلة تُحذف بعد 30 يومًا. رمز الإشعارات حتى تسجيل الخروج. سجلات الدخول حتى انتهاء ذلك الدخول. سجلات المدرسة والرسائل والمستندات وسجل التغييرات ما دامت المدرسة تحتاجها لعملها، ويُحفظ بعضها للمدة التي يفرضها القانون حتى بعد مغادرة الطالب. عند توقف المدرسة عن استخدام Munaxa School يمكن تصدير بياناتها لمدة 90 يومًا ثم تُحذف خلال 30 يومًا أخرى، ومن النسخ الاحتياطية خلال 35 يومًا بعد ذلك. كل الاتصالات مشفّرة والبيانات مخزّنة مشفّرة، وبيانات كل مدرسة منفصلة عن غيرها. إذا عرّض اختراق بياناتك لخطر جسيم نبلغ المدرسة فورًا لكي تُبلَّغ أنت خلال 24 ساعة ووحدة حماية البيانات الشخصية خلال 72 ساعة من اكتشافه.',
  },
  {
    heading: 'حقوقك وحذف الحساب',
    body: `يحق لك معرفة بياناتك والاطلاع عليها والحصول على نسخة منها، وسحب موافقتك، وتصحيحها أو تحديثها، وتقييد معالجتها، ومحوها أو إخفاؤها، والاعتراض على معالجتها، ونقل نسخة منها إلى جهة أخرى، والعلم بأي اختراق يمسها. ويمكن لولي الأمر فعل ذلك عن طفله، دون أي كلفة أو أثر على الحساب أو على مقعد الطفل في المدرسة. اطلب ذلك من إدارة المدرسة أولًا، أو راسلنا على ${site.contactEmail}. وإن لم يرضك الرد يمكنك تقديم شكوى إلى وحدة حماية البيانات الشخصية في وزارة الاقتصاد الرقمي والريادة. طريقة طلب حذف الحساب في ${site.url}/delete-account.`,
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
