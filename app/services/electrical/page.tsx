import type { Metadata } from 'next';
import ServiceDetailView, { ServicePageData } from '../../components/ServiceDetailView';

export const metadata: Metadata = {
  title: 'هندسة الكهرباء | معيار - miyar',
  description:
    'تصميم الأنظمة الكهربائية للمباني، أنظمة التيار الخفيف (ELV)، الأنظمة الكهربائية الصناعية، أنظمة الطاقة البديلة، ودراسات وتحليل الأنظمة الكهربائية.',
  alternates: { canonical: '/services/electrical' },
  openGraph: {
    title: 'هندسة الكهرباء | معيار - miyar',
    description:
      'تصميم الأنظمة الكهربائية للمباني والتيار الخفيف والأنظمة الصناعية والطاقة البديلة ودراسات التحليل الكهربائي.',
    url: '/services/electrical',
    images: [{ url: '/og-image.jpg', width: 800, height: 800, alt: 'هندسة الكهرباء | معيار' }],
  },
};

const electricalData: ServicePageData = {
  docTitle: { ar: 'هندسة الكهرباء | معيار', en: 'Electrical Engineering | miyar' },
  badge: { ar: 'الأنظمة الكهربائية والطاقة', en: 'Electrical Systems & Power' },
  headerTitle: { ar: 'هندسة الكهرباء', en: 'Electrical Engineering' },
  headerSubtitle: {
    ar: 'تصميم وتحليل الأنظمة الكهربائية للمباني والمنشآت الصناعية وأنظمة التيار الخفيف والطاقة البديلة وفق أعلى معايير السلامة والكفاءة.',
    en: 'Design and analysis of building, industrial, ELV, and renewable energy electrical systems to international safety and efficiency standards.',
  },
  ctaText: { ar: 'اطلب هذه الخدمة الآن', en: 'Request This Service Now' },
  features: [
    {
      title: {
        ar: 'تصميم الأنظمة الكهربائية للمباني (Electrical Design)',
        en: 'Building Electrical Systems Design',
      },
      description: {
        ar: 'إعداد التصميمات والمخططات التنفيذية للإنارة ومقابس القوى ولوحات التوزيع الكهربائية وحساب الأحمال ومقاطع الكابلات وأنظمة التأريض والحماية من الصواعق، بما يضمن التشغيل الآمن وتقليل الفواقد الكهربائية.',
        en: 'Complete electrical design for lighting, power outlets, distribution boards, load schedules, cable sizing, earthing, and lightning protection ensuring safe operation and low energy losses.',
      },
      images: [
        {
          src: '/images/electrical/building-electrical.svg',
          alt: { ar: 'تصميم الأنظمة الكهربائية للمباني', en: 'Building Electrical Systems Design' },
        },
      ],
      reverse: false,
    },
    {
      title: {
        ar: 'تصميم أنظمة التيار الخفيف (ELV Systems)',
        en: 'Extra Low Voltage (ELV) Systems Design',
      },
      description: {
        ar: 'تصميم متكامل لأنظمة كاميرات المراقبة (CCTV)، شبكات البيانات والاتصالات (Data & Telecom)، إنذار الحريق، أنظمة الدخول والتحكم (Access Control)، والأنظمة الصوتية والإذاعة الداخلية.',
        en: 'Integrated design for CCTV surveillance, structured data and telecom networks, fire alarm systems, access control, and public address audio systems.',
      },
      images: [
        {
          src: '/images/electrical/elv-systems.svg',
          alt: { ar: 'تصميم أنظمة التيار الخفيف ELV', en: 'ELV Systems Integration' },
        },
      ],
      reverse: true,
    },
    {
      title: {
        ar: 'تصميم الأنظمة الكهربائية الصناعية (Industrial Electrical Design)',
        en: 'Industrial Electrical Design',
      },
      description: {
        ar: 'هندسة وتصميم شبكات التغذية للمصانع وخطوط الإنتاج، لوحات التحكم والمحركات (MCC)، أنظمة تصحيح معامل القدرة، وحماية المعدات الثقيلة لضمان استمرارية التشغيل بأعلى كفاءة.',
        en: 'Power distribution design for factories and production lines, Motor Control Centers (MCC), power factor correction panels, and heavy equipment protection for continuous uptime.',
      },
      images: [
        {
          src: '/images/electrical/industrial-electrical.svg',
          alt: { ar: 'تصميم الأنظمة الكهربائية الصناعية', en: 'Industrial Electrical & MCC Design' },
        },
      ],
      reverse: false,
    },
    {
      title: {
        ar: 'تصميم أنظمة الطاقة البديلة (Renewable Energy Systems)',
        en: 'Renewable Energy Systems Design',
      },
      description: {
        ar: 'دراسة وتصميم منظومات الطاقة الشمسية (On-Grid / Off-Grid / Hybrid) وحساب سعات الألواح والعواكس والبطاريات لتحقيق استقلالية واستدامة في الطاقة وخفض تكاليف التشغيل.',
        en: 'Sizing and engineering of solar PV systems (On-Grid, Off-Grid, and Hybrid), including panels, inverters, and battery storage for sustainable power and lower operating costs.',
      },
      images: [
        {
          src: '/images/electrical/renewable-energy.svg',
          alt: { ar: 'تصميم أنظمة الطاقة البديلة والشمسية', en: 'Renewable & Solar PV Systems' },
        },
      ],
      reverse: true,
    },
    {
      title: {
        ar: 'دراسات وتحليل الأنظمة الكهربائية (Electrical Engineering Studies)',
        en: 'Electrical Engineering Studies & Analysis',
      },
      description: {
        ar: 'إجراء دراسات تيار القصر (Short Circuit)، هبوط الجهد (Voltage Drop)، تنسيق الحماية (Protection Coordination)، وتدقيق كفاءة الطاقة لرفع موثوقية الشبكة ومنع الأعطال المفاجئة.',
        en: 'Comprehensive short-circuit calculations, voltage drop analysis, protection coordination, and energy audits to improve network reliability and prevent unplanned outages.',
      },
      images: [
        {
          src: '/images/electrical/electrical-studies.svg',
          alt: { ar: 'دراسات وتحليل الأنظمة الكهربائية', en: 'Electrical Engineering Studies' },
        },
      ],
      reverse: false,
    },
  ],
};

export default function ElectricalServicePage() {
  return <ServiceDetailView data={electricalData} />;
}
