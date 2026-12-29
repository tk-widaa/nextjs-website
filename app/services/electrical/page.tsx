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
        ar: 'نقدم حلولاً متكاملة لتصميم الأنظمة الكهربائية للمباني، بدءاً من دراسة الأحمال والحسابات الهندسية، وصولاً إلى إعداد المخططات التنفيذية واختيار مكونات الأنظمة. نحرص على تحقيق أعلى مستويات الدقة والكفاءة والسلامة، وفقاً للأكواد والمعايير الهندسية المعتمدة، مع مراعاة متطلبات المشروع وقابلية التنفيذ والتشغيل.',
        en: 'We provide integrated building electrical system design solutions, from load studies and engineering calculations to shop drawings and component selection, ensuring precision, efficiency, and safety in accordance with approved codes and standards.',
      },
      images: [
        {
<<<<<<< HEAD
          src: '/images/electrical/building-electrical.jpg',
          alt: { ar: 'مهندس يفحص لوحة تأمينات الكهرباء للمباني', en: 'Engineer inspecting building electrical protection panel' },
=======
          src: '/images/electrical/123.jpg',
          alt: { ar: 'تصميم الأنظمة الكهربائية للمباني', en: 'Building Electrical Systems Design' },
>>>>>>> 03476141caec3d7e640c30e21c43f1ab2a638eff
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
        ar: 'نقدم حلولاً هندسية متكاملة لتصميم أنظمة الأمن والمراقبة والاتصالات والسلامة، تشمل أنظمة إنذار الحريق، كاميرات المراقبة، شبكات البيانات والتحكم في الدخول. نعتمد على التخطيط الدقيق والتنسيق بين الأنظمة لضمان التكامل والموثوقية وسهولة التشغيل، وفقاً للمعايير الفنية والأكواد المعتمدة ومتطلبات كل مشروع.',
        en: 'We deliver integrated engineering design for security, surveillance, communication, and safety systems, including fire alarm, CCTV, data networks, and access control, ensuring reliability and ease of operation according to approved technical standards.',
      },
      images: [
        {
          src: '/images/electrical/elv-systems.jpg',
          alt: { ar: 'وحدة إنارة معلقة وأنظمة سقفية وتيار خفيف', en: 'Pendant lighting and ELV ceiling systems' },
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
        ar: 'نقدم حلولاً هندسية متخصصة لتصميم الأنظمة الكهربائية الصناعية وأنظمة التحكم، تشمل لوحات التوزيع والتشغيل، دوائر التحكم والحماية، وأنظمة تشغيل المحركات والأتمتة الصناعية. نركز على دقة التصميم وكفاءة الأداء وموثوقية التشغيل، مع مراعاة طبيعة العمليات الصناعية ومتطلبات السلامة والمعايير الهندسية المعتمدة.',
        en: 'We offer specialized engineering solutions for industrial electrical and control systems, including distribution and operation panels, control and protection circuits, motor drives, and industrial automation with focus on accuracy, efficiency, and safety.',
      },
      images: [
        {
          src: '/images/electrical/industrial-electrical.jpg',
          alt: { ar: 'لوحات وأسلاك كهربائية صناعية منظمة', en: 'Organized industrial electrical panels and wiring' },
        },
      ],
      reverse: false,
    },
    {
      title: {
        ar: 'تصميم أنظمة الطاقة البديلة والمتجددة (Alternative & Renewable Energy Systems)',
        en: 'Alternative & Renewable Energy Systems Design',
      },
      description: {
        ar: 'نقدم حلولاً هندسية متكاملة لتصميم وتطوير أنظمة الطاقة البديلة والمتجددة، تشمل الطاقة الشمسية وطاقة الرياح والطاقة الكهرومائية وأنظمة تخزين الطاقة والحلول الهجينة. نعتمد على دراسة الاحتياجات وتحليل الموارد وتحديد التقنيات والسعات المناسبة، بهدف تحقيق كفاءة الطاقة واستدامة التشغيل والجدوى الاقتصادية، وفقاً للمعايير الهندسية المعتمدة ومتطلبات كل مشروع.',
        en: 'We provide integrated engineering solutions for designing and developing alternative and renewable energy systems, including solar, wind, hydropower, energy storage, and hybrid solutions focused on efficiency, sustainability, and economic feasibility.',
      },
      images: [
        {
          src: '/images/electrical/renewable-energy.jpg',
          alt: { ar: 'توربينة رياح لتوليد الكهرباء والطاقة المتجددة', en: 'Wind turbine for renewable energy generation' },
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
        ar: 'نقدم دراسات وتحليلات هندسية متخصصة لتقييم أداء الأنظمة الكهربائية وتحسين كفاءتها وموثوقيتها، تشمل تحليل الأحمال، ودراسات القصر الكهربائي، وتنسيق أنظمة الحماية، وجودة الطاقة. نعتمد على الحسابات الهندسية والمحاكاة الفنية لتحديد المشكلات وتقييم الحلول، بما يضمن سلامة الأنظمة واستقرار تشغيلها وفقاً للمعايير الهندسية المعتمدة.',
        en: 'We conduct specialized engineering studies and analyses to evaluate electrical system performance, including load analysis, short-circuit studies, protection coordination, and power quality to ensure safety and operational stability.',
      },
      images: [
        {
          src: '/images/electrical/electrical-studies.jpg',
          alt: { ar: 'مخطط ودوائر إلكترونية لدراسات وتحليل الأنظمة الكهربائية', en: 'Schematic blueprint and circuit boards for electrical engineering studies' },
        },
      ],
      reverse: false,
    },
  ],
};

export default function ElectricalServicePage() {
  return <ServiceDetailView data={electricalData} />;
}
