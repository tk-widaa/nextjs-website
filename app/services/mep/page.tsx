import type { Metadata } from 'next';
import ServiceDetailView, { ServicePageData } from '../../components/ServiceDetailView';

export const metadata: Metadata = {
  title: 'تصميم أنظمة MEP | معيار - miyar',
  description:
    'حلول هندسية متكاملة لأنظمة التكييف والتهوية (HVAC)، ومكافحة الحريق، والصرف الصحي وتغذية المياه وكفاءة الطاقة وفق أحدث الأكواد العالمية.',
  alternates: { canonical: '/services/mep' },
  openGraph: {
    title: 'تصميم أنظمة MEP | معيار - miyar',
    description:
      'حلول هندسية متكاملة لأنظمة التكييف ومكافحة الحريق والصرف الصحي وكفاءة الطاقة وفق أحدث الأكواد العالمية.',
    url: '/services/mep',
    images: [{ url: '/og-image.jpg', width: 800, height: 800, alt: 'تصميم أنظمة MEP | معيار' }],
  },
};

const mepData: ServicePageData = {
  docTitle: { ar: 'تصميم أنظمة MEP | معيار', en: 'MEP Systems Design | miyar' },
  badge: { ar: 'الخدمات الميكانيكية والكهربائية', en: 'Mechanical, Electrical & Plumbing' },
  headerTitle: { ar: 'تصميم أنظمة MEP', en: 'MEP Systems Design' },
  headerSubtitle: {
    ar: 'حلول هندسية متكاملة لضمان كفاءة أنظمة المباني من تكييف ومكافحة حريق وصرف صحي.',
    en: 'Integrated engineering solutions ensuring building systems efficiency across HVAC, fire protection, and plumbing.',
  },
  ctaText: { ar: 'اطلب هذه الخدمة الآن', en: 'Request This Service Now' },
  features: [
    {
      title: { ar: 'أنظمة التكييف والتهوية (HVAC)', en: 'HVAC & Ventilation Systems' },
      description: {
        ar: 'نقوم بتصميم أنظمة تكييف هواء حديثة توفر أقصى سبل الراحة بأعلى كفاءة في استهلاك الطاقة. سواء كانت مساحات تجارية ضخمة أو مجمعات صناعية، نضمن لك تدفق هواء نقي وحرارة مثالية في جميع الأوقات باستخدام أرقى المعايير الهندسية (ASHRAE).',
        en: 'We design modern HVAC systems delivering maximum thermal comfort with peak energy efficiency. For large commercial towers or industrial facilities, we engineer optimal airflow and temperature control in full compliance with ASHRAE standards.',
      },
      images: [
        {
          src: '/images/mep/5978737632046943510.jpg',
          alt: { ar: 'تصميم أنظمة التكييف والتهوية HVAC', en: 'HVAC Systems Engineering Design' },
        },
      ],
      reverse: false,
    },
    {
      title: { ar: 'هندسة الحماية من الحرائق والسلامة', en: 'Fire Protection & Life Safety Engineering' },
      description: {
        ar: 'في مجالات الحماية والسلامة، لا يوجد مجال للارتجال. نحن نصمم وننفذ منظومات متكاملة لمكافحة الحريق والإنذار المبكر، تخضع لمعايير هندسية صارمة وكودات عالمية (NFPA). هدفنا ليس فقط تلبية اشتراطات الدفاع المدني، بل إخضاع المخاطر لسيطرة تامة، لضمان حماية أرواحكم وممتلكاتكم بأعلى درجات الدقة والجاهزية.',
        en: 'In life safety, there is zero room for guesswork. We design comprehensive firefighting and early-detection systems under strict NFPA standards—not only to pass civil defense approvals, but to keep assets and people protected with total precision.',
      },
      images: [
        {
          src: '/images/mep/5978737632046943511.jpg',
          alt: { ar: 'منظومة شبكات مكافحة الحريق', en: 'Firefighting Network & Pump Systems' },
        },
        {
          src: '/images/mep/IMG_20261118_103644_722.jpg',
          alt: { ar: 'تفاصيل مخططات السلامة والإنذار', en: 'Fire Protection & Safety Layout Details' },
        },
      ],
      reverse: true,
    },
    {
      title: { ar: 'الأنظمة الصحية وتمديدات المياه', en: 'Plumbing & Water Supply Systems' },
      description: {
        ar: 'تصميم هندسي دقيق لشبكات المياه والصرف الصحي (Plumbing) يضمن عدم حدوث أي اختناقات أو تسريبات مستقبلية. نركز على استدامة المياه وتوزيعها الأمثل في المباني السكنية والتجارية والمستشفيات، مع تصميم محطات ضخ قادرة على تلبية أي أحمال.',
        en: 'Precision plumbing and drainage engineering preventing bottlenecks or leaks. We optimize water sustainability, booster pump stations, and distribution pressure across residential, commercial, and healthcare buildings.',
      },
      images: [
        {
          src: '/images/mep/5767392517727916577.jpg',
          alt: { ar: 'مجمع صمامات وخطوط التغذية والمحابس', en: 'Distribution Piping Manifold & Shutoff Valves' },
        },
        {
          src: '/images/mep/5767392517727916575.jpg',
          alt: { ar: 'تنظيم المسارات الرأسية لشبكات التمديدات', en: 'Aligned Vertical Piping Risers & Conduits' },
        },
        {
          src: '/images/mep/5767392517727916574.jpg',
          alt: { ar: 'نقاط القياس والعدادات لشبكات التغذية', en: 'Metered Piping Distribution Assemblies' },
        },
        {
          src: '/images/mep/5767392517727916576.jpg',
          alt: { ar: 'تمديدات الصرف والمعدات داخل غرف الميكانيكا', en: 'Mechanical Room Drainage & Pipe Routing' },
        },
      ],
      reverse: false,
    },
    {
      title: { ar: 'حلول كفاءة الطاقة في المباني', en: 'Building Energy Efficiency & BMS' },
      description: {
        ar: 'نهتم بتقاطع الميكانيكا مع الكهرباء والأنظمة الذكية (BMS) لنصل بمشروعك إلى أعلى مستويات كفاءة استهلاك الموارد. تساعد أنظمتنا على خفض التكاليف التشغيلية للمبنى بشكل ملحوظ مع مراعاة المعايير البيئية وشهادات المباني الخضراء.',
        en: 'We bridge mechanical systems with electrical controls and Building Management Systems (BMS) to maximize resource efficiency, cut operational costs, and support green building standards.',
      },
      images: [
        {
          src: '/images/mep/5978737632046943513.jpg',
          alt: { ar: 'إدارة الطاقة والأنظمة الذكية في المباني', en: 'Building Energy Efficiency & Smart Control' },
        },
      ],
      reverse: true,
    },
  ],
};

export default function MEPService() {
  return <ServiceDetailView data={mepData} sectionKey="service_mep" />;
}
