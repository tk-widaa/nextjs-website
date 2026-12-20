import type { Metadata } from 'next';
import ServiceDetailView, { ServicePageData } from '../../components/ServiceDetailView';

export const metadata: Metadata = {
  title: 'تصنيع وتوريد قطع الغيار المخصصة | معيار - miyar',
  description:
    'التصميم الميكانيكي ثلاثي الأبعاد (CAD)، تحليل الإجهادات (FEA)، الهندسة العكسية، وتوافق التصنيع للقطع الميكانيكية الدقيقة.',
  alternates: { canonical: '/services/custom-parts' },
  openGraph: {
    title: 'تصنيع وتوريد قطع الغيار المخصصة | معيار - miyar',
    description: 'تصميم وهندسة وتوريد القطع الميكانيكية المعقدة بدقة متناهية لتلائم المتطلبات التشغيلية.',
    url: '/services/custom-parts',
    images: [{ url: '/og-image.jpg', width: 800, height: 800, alt: 'تصميم أجزاء مخصصة | معيار' }],
  },
};

const customPartsData: ServicePageData = {
  docTitle: { ar: 'تصميم أجزاء مخصصة | معيار', en: 'Custom Parts Design | miyar' },
  badge: { ar: 'الهندسة الميكانيكية والتصنيع', en: 'Mechanical CAD & Precision Parts' },
  headerTitle: { ar: 'تصميم أجزاء مخصصة', en: 'Custom Parts Design' },
  headerSubtitle: {
    ar: 'تصميم وتعديل القطع الميكانيكية المعقدة لتلائم احتياجاتك التشغيلية الخاصة.',
    en: 'Precision CAD engineering and modification of complex mechanical components tailored to your operations.',
  },
  ctaText: { ar: 'اطلب تصنيع قطعتك', en: 'Request Your Custom Part' },
  features: [
    {
      title: { ar: 'التصميم الميكانيكي 3D (CAD)', en: '3D Mechanical CAD Modeling' },
      description: {
        ar: 'نترجم التحديات الميكانيكية إلى نماذج ثلاثية الأبعاد تفصيلية ودقيقة. باستخدام أقوى برمجيات التصميم الهندسي (SolidWorks, AutoCAD)، نصل إلى الشكل الهندسي الأمثل للقطعة مع مراعاة كافة التفاوتات المسموحة (Tolerances) المطلوبة في بيئة العمل.',
        en: 'We convert mechanical challenges into fabrication-ready 3D models using SolidWorks and AutoCAD, respecting critical geometric tolerances (GD&T) and operational clearances.',
      },
      images: [
        {
          src: '/images/custom_parts/5978737632046943522.jpg',
          alt: { ar: 'التصميم الميكانيكي ثلاثي الأبعاد CAD', en: '3D Mechanical CAD Design' },
        },
      ],
      reverse: false,
    },
    {
      title: { ar: 'التحليل الحركي والإجهادات (FEA)', en: 'Kinematic & Stress Analysis (FEA)' },
      description: {
        ar: 'لا نكتفي بالشكل وحسب، بل نعرض القطع لاختبارات محاكاة حاسوبية قاسية قبل تصنيعها. نحسب الإجهادات الحرارية والتمزق والميكانيكا الحركية باستخدام أساليب العناصر المحدودة (Finite Element Analysis) لنضمن عدم حدوث انهيار تحت الضغط العالي.',
        en: 'Beyond geometry, we validate every component under simulated thermal, fatigue, and structural loads via Finite Element Analysis (FEA) before machining begins.',
      },
      images: [
        {
          src: '/images/custom_parts/5978737632046943523.jpg',
          alt: { ar: 'تحليل العناصر المحدودة والإجهادات FEA', en: 'Finite Element Stress Simulation' },
        },
      ],
      reverse: true,
    },
    {
      title: { ar: 'تصنيع القطع المعقدة (الهندسة العكسية)', en: 'Complex Spare Parts & Reverse Engineering' },
      description: {
        ar: 'عند تلف قطعة غيار نادرة ومكلفة جداً، نتدخل لإنقاذ الموقف عبر استخراج القياسات والأبعاد منها بدقة (Reverse Engineering). نعيد إنتاج رسومات هندسية قابلة للتنفيذ الفوري لتصنيع القطعة البديلة بمواد أقوى وعمر افتراضي أطول محلياً.',
        en: 'When rare or discontinued OEM parts fail, we perform precise reverse engineering to recreate production drawings and manufacture stronger, longer-lasting replacements locally.',
      },
      images: [
        {
          src: '/images/custom_parts/5978737632046943524.jpg',
          alt: { ar: 'الهندسة العكسية لقطع الغيار', en: 'Reverse Engineering of Mechanical Parts' },
        },
      ],
      reverse: false,
    },
    {
      title: { ar: 'اختيار المواد وتوافق التصنيع (DFM)', en: 'Material Selection & Design for Manufacturing' },
      description: {
        ar: 'لكل بيئة صناعية متطلبات خاصة من صلابة ومقاومة للتآكل. نوجهك لاختيار المعادن والسبائك المثالية لقطعتك (Stainless Steel, Aluminum, Polymers)، مع مراعاة ملاءمة التصميم لعمليات التشغيل الميكانيكي (CNC Machining) لتقليل تكلفة الإنتاج.',
        en: 'Every industrial environment demands specific hardness and corrosion resistance. We guide alloy and polymer selection (Stainless Steel, Aluminum, Engineering Plastics) optimized for CNC machining.',
      },
      images: [
        {
          src: '/images/custom_parts/5978737632046943525.jpg',
          alt: { ar: 'اختيار المعادن والتوافق التصنيعي CNC', en: 'Material Selection & CNC DFM' },
        },
      ],
      reverse: true,
    },
  ],
};

export default function CustomPartsService() {
  return <ServiceDetailView data={customPartsData} sectionKey="service_parts" />;
}
