import type { Metadata } from 'next';
import ServiceDetailView, { ServicePageData } from '../../components/ServiceDetailView';

export const metadata: Metadata = {
  title: 'دراسة وتصميم وتوريد خطوط الإنتاج | معيار - miyar',
  description:
    'تحليل وتطوير خطوط الإنتاج الصناعية، الأتمتة الصناعية والتحكم الآلي، وتقليل الفواقد لرفع الجودة وكفاءة التشغيل.',
  alternates: { canonical: '/services/production-lines' },
  openGraph: {
    title: 'دراسة وتصميم وتوريد خطوط الإنتاج | معيار - miyar',
    description: 'تحليل وتطوير خطوط الإنتاج الصناعية لرفع الجودة وتحسين كفاءة التشغيل وتخفيض الهدر.',
    url: '/services/production-lines',
    images: [{ url: '/og-image.jpg', width: 800, height: 800, alt: 'خطوط الإنتاج | معيار' }],
  },
};

const productionLinesData: ServicePageData = {
  docTitle: { ar: 'خطوط الإنتاج | معيار', en: 'Production Lines | miyar' },
  badge: { ar: 'الهندسة الصناعية والأتمتة', en: 'Industrial Engineering & Automation' },
  headerTitle: { ar: 'خطوط الإنتاج', en: 'Production Lines' },
  headerSubtitle: {
    ar: 'تحليل وتطوير خطوط الإنتاج التصنيعية لرفع الجودة وتحسين كفاءة التشغيل.',
    en: 'Analyzing and engineering industrial production lines to boost throughput, quality, and uptime.',
  },
  ctaText: { ar: 'طور خط إنتاجك معنا', en: 'Upgrade Your Production Line' },
  features: [
    {
      title: { ar: 'تصميم وبناء خطوط ذكية', en: 'Smart Production Line Layout & Engineering' },
      description: {
        ar: 'نبدأ معك من الصفر لترجمة أفكارك الصناعية إلى خطوط إنتاج فعلية تعمل بتزامن مثالي. نقوم باختيار الآلات، وحساب الطاقات الإنتاجية، وضبط الإيقاع (Takt Time) لضمان تسلسل سلس بين مراحل التصنيع المختلفة وبدون أي عنق زجاجة.',
        en: 'From concept to commissioning, we translate industrial goals into synchronized production lines. We select machinery, calculate capacities, and balance Takt Time to eliminate bottlenecks across manufacturing stages.',
      },
      images: [
        {
          src: '/images/production_lines/5978737632046943518.jpg',
          alt: { ar: 'تصميم وتجهيز خطوط الإنتاج', en: 'Production Line Setup & Engineering' },
        },
      ],
      reverse: false,
    },
    {
      title: { ar: 'الروبوتات والتحكم الآلي', en: 'Robotics & Automated Control Systems' },
      description: {
        ar: 'أتمتة العمليات (Automation) أصبحت ضرورة للبقاء في المنافسة. نطور حلول تحكم ذكية وبرمجة حركية للروبوتات، ليتم تقليل التدخل البشري في المهام الخطرة والمتكررة، مما ينعكس على سلامة العمال ودقة المنتج النهائي بشكل كبير.',
        en: 'Automation is essential for competitiveness. We engineer intelligent PLC/SCADA control and motion systems that reduce manual intervention in hazardous or repetitive tasks, improving worker safety and product consistency.',
      },
      images: [
        {
          src: '/images/production_lines/5978737632046943519.jpg',
          alt: { ar: 'الروبوتات والأتمتة الصناعية', en: 'Robotics & Industrial Automation' },
        },
      ],
      reverse: true,
    },
    {
      title: { ar: 'تحليل وتقليل الفواقد (Lean)', en: 'Lean Manufacturing & Waste Reduction' },
      description: {
        ar: 'نطبق مبادئ التصنيع الرشيق (Lean Manufacturing) لاكتشاف الهدر المخفي في الوقت، الطاقة، أو المواد الخام. من خلال خوارزميات حسابية وأدوات إحصائية، نُعيد توازن الخط لنصل بك إلى تصنيع مرن يستجيب لطلبات السوق فوراً.',
        en: 'We apply Lean Manufacturing methodologies to uncover hidden waste in cycle time, energy, and raw materials, rebalancing lines for agile and cost-effective industrial output.',
      },
      images: [
        {
          src: '/images/production_lines/5978737632046943520.jpg',
          alt: { ar: 'التصنيع الرشيق وتقليل الفواقد', en: 'Lean Manufacturing Optimization' },
        },
      ],
      reverse: false,
    },
    {
      title: { ar: 'السلامة والتوافق مع المعايير الدولية', en: 'Safety & International Compliance (OSHA / CE)' },
      description: {
        ar: 'بيئة التصنيع الآمنة أساس الاستدامة. نزود خطوط الإنتاج بكافة وسائل الحماية والمستشعرات الضوئية وأزرار التوقف الطارئ (E-Stop)، مع تصميم متوافق مع معايير السلامة المهنية (OSHA, CE).',
        en: 'A safe factory floor is the foundation of sustainable output. We integrate light curtains, machine guarding, and E-Stop interlocks compliant with OSHA and CE safety directives.',
      },
      images: [
        {
          src: '/images/production_lines/5978737632046943521.jpg',
          alt: { ar: 'السلامة الصناعية في خطوط الإنتاج', en: 'Industrial Safety & Standards Compliance' },
        },
      ],
      reverse: true,
    },
  ],
};

export default function ProductionLinesService() {
  return <ServiceDetailView data={productionLinesData} sectionKey="service_production" />;
}
