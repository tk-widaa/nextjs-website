import type { Metadata } from 'next';
import ServiceDetailView, { ServicePageData } from '../../components/ServiceDetailView';

export const metadata: Metadata = {
  title: 'الاستشارات الهندسية والصناعية | معيار - miyar',
  description:
    'المراجعة والتدقيق الفني للمخططات، الإشراف على المشاريع، دراسات الجدوى الفنية وتقييم المخاطر، وهندسة القيمة لخفض التكاليف.',
  alternates: { canonical: '/services/consulting' },
  openGraph: {
    title: 'الاستشارات الهندسية والصناعية | معيار - miyar',
    description: 'خبرات ميكانيكية احترافية واستشارات صناعية متقدمة للمشاريع والمصانع.',
    url: '/services/consulting',
    images: [{ url: '/og-image.jpg', width: 800, height: 800, alt: 'الاستشارات الهندسية | معيار' }],
  },
};

const consultingData: ServicePageData = {
  docTitle: { ar: 'الاستشارات الهندسية | معيار', en: 'Engineering Consulting | miyar' },
  badge: { ar: 'الخبرة والتدقيق الفني', en: 'Technical Advisory & Auditing' },
  headerTitle: { ar: 'الاستشارات الهندسية', en: 'Engineering Consulting' },
  headerSubtitle: {
    ar: 'خبرات ميكانيكية احترافية تضع مشروعك على طريق النجاح من اليوم الأول.',
    en: 'Specialized mechanical engineering expertise setting your project up for success from day one.',
  },
  ctaText: { ar: 'احجز موعد استشارة', en: 'Book a Consultation' },
  features: [
    {
      title: { ar: 'المراجعة والتدقيق الفني للمخططات', en: 'Technical Blueprint Auditing & Review' },
      description: {
        ar: 'تدارك الأخطاء على الورق يوفر آلاف الدولارات في موقع العمل. يقوم خبراؤنا بالتدقيق المعمق في الرسومات الهندسية، وحسابات الأحمال، ومخططات التنفيذ لضمان خلوها من أي تعارض ميكانيكي وكهربي ولمطابقتها مع الأكواد القياسية.',
        en: 'Catching clashes on paper saves substantial cost on site. Our engineers audit shop drawings, load calculations, and MEP coordination to ensure zero clashes and full code compliance.',
      },
      images: [
        {
          src: '/images/engineering_consultancy/5978737632046943530.jpg',
          alt: { ar: 'المراجعة الفنية للمخططات الهندسية', en: 'Technical Plan Review & Auditing' },
        },
      ],
      reverse: false,
    },
    {
      title: { ar: 'الإشراف على مشاريع البنية التحتية', en: 'Infrastructure & Site Execution Supervision' },
      description: {
        ar: 'الجودة ليست مجرد توصيات بل متابعة يومية بالموقع. نقدم إشرافاً دقيقاً على مقاولي التنفيذ للتأكد من استخدام المواد المحددة سلفاً في كراسة الشروط وتركيبها بأسلوب هندسي صحيح يضمن الأمان وطول عمر النظام في المشاريع الحساسة.',
        en: 'Quality requires disciplined field verification. We supervise contractors to ensure approved materials, proper installation tolerances, and reliable commissioning for mission-critical facilities.',
      },
      images: [
        {
          src: '/images/engineering_consultancy/5978737632046943531.jpg',
          alt: { ar: 'الإشراف الهندسي على المشاريع', en: 'Engineering Site Supervision' },
        },
      ],
      reverse: true,
    },
    {
      title: { ar: 'دراسات الجدوى الفنية وتقييم المخاطر', en: 'Technical Feasibility & Risk Assessment' },
      description: {
        ar: 'قبل ضخ استثمارات رأسمالية كبيرة في إضاءة منشأة، خط إنتاج، أو تكنولوجيا صناعية مستجدة، نقدم دراسة جدوى فنية عميقة. نحلل قدرات المعدات مقارنة باحتياجات السوق الحقيقية ونلخص لك دراسة العائد التقني على المدى الطويل (ROI).',
        en: 'Before committing heavy CAPEX to new machinery or facilities, we deliver thorough technical feasibility studies benchmarking equipment performance, lifecycle risks, and long-term ROI.',
      },
      images: [
        {
          src: '/images/engineering_consultancy/5978737632046943532.jpg',
          alt: { ar: 'دراسات الجدوى وتقييم المخاطر الهندسية', en: 'Feasibility Studies & Risk Evaluation' },
        },
      ],
      reverse: false,
    },
    {
      title: { ar: 'هندسة القيمة لخفض التكاليف (Value Engineering)', en: 'Value Engineering & Cost Optimization' },
      description: {
        ar: 'نعيد تقييم التصميمات لتحقيق نفس الأهداف الوظيفية والجمالية والجودة ولكن بتكلفة أقل. عن طريق استبدال المواد الباهظة أو الاستغناء عن الأجزاء التي لا تقدم فائدة حقيقية للمستخدم النهائي، نوفر ميزانيات ضخمة لعملائنا.',
        en: 'We re-evaluate designs to achieve identical performance, safety, and durability at lower capital cost—eliminating over-specification and identifying smart material alternatives.',
      },
      images: [
        {
          src: '/images/engineering_consultancy/5978737632046943533.jpg',
          alt: { ar: 'هندسة القيمة وتخفيض التكاليف', en: 'Value Engineering Optimization' },
        },
      ],
      reverse: true,
    },
  ],
};

export default function ConsultingService() {
  return <ServiceDetailView data={consultingData} sectionKey="service_consulting" />;
}
