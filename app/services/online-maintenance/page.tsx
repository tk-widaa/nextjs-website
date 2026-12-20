import type { Metadata } from 'next';
import ServiceDetailView, { ServicePageData } from '../../components/ServiceDetailView';

export const metadata: Metadata = {
  title: 'الصيانة والتشخيص الهندسي عن بعد | معيار - miyar',
  description:
    'المراقبة والتشخيص الذكي عن بعد (IoT)، خطط الصيانة الوقائية والتنبؤية (PdM)، الدعم الفني المباشر، وتحليل أسباب الأعطال الجذري (RCA).',
  alternates: { canonical: '/services/online-maintenance' },
  openGraph: {
    title: 'الصيانة والتشخيص الهندسي عن بعد | معيار - miyar',
    description: 'تشخيص الأعطال المعقدة عن بعد ودعم فني هندسي مستمر لحماية استثماراتك.',
    url: '/services/online-maintenance',
    images: [{ url: '/og-image.jpg', width: 800, height: 800, alt: 'الصيانة والتشغيل | معيار' }],
  },
};

const maintenanceData: ServicePageData = {
  docTitle: { ar: 'الصيانة والتشغيل | معيار', en: 'Maintenance & Operations | miyar' },
  badge: { ar: 'الموثوقية واستمرارية التشغيل', en: 'Reliability & Remote Diagnostics' },
  headerTitle: { ar: 'الصيانة والتشغيل', en: 'Maintenance & Operations' },
  headerSubtitle: {
    ar: 'تشخيص الأعطال المعقدة عن بعد ودعم فني هندسي مستمر لحماية استثماراتك.',
    en: 'Remote complex fault diagnostics and continuous engineering support protecting your industrial uptime.',
  },
  ctaText: { ar: 'اطلب دعم الصيانة الآن', en: 'Request Maintenance Support' },
  features: [
    {
      title: { ar: 'المراقبة والتشخيص الذكي عن بعد (IoT)', en: 'Smart Remote Monitoring & Diagnostics (IoT)' },
      description: {
        ar: 'تدارك الأعطال قبل وقوعها هو جوهر الصيانة الحديثة. عبر ربط أنظمتك ومعداتك بمستشعرات ذكية (IoT)، نستقبل قراءات درجات الحرارة والاهتزازات وسرعة المحركات بشكل لحظي لنحللها هندسياً ونوجه فرق الصيانة لديك بالخطوات الدقيقة.',
        en: 'Preventing failures before they occur defines modern reliability. Through IoT telemetry on vibration, temperature, and motor loads, we diagnose anomalies remotely and guide your on-site technicians accurately.',
      },
      images: [
        {
          src: '/images/maintenance_and_operation/5978737632046943526.jpg',
          alt: { ar: 'المراقبة والتشخيص الذكي عن بعد IoT', en: 'Remote IoT Diagnostics & Monitoring' },
        },
      ],
      reverse: false,
    },
    {
      title: { ar: 'خطط الصيانة الوقائية والتنبؤية (PdM)', en: 'Preventive & Predictive Maintenance Plans (PdM)' },
      description: {
        ar: 'التوقف المفاجئ يعني خسائر فادحة. نضع لك جداول صيانة وقائية مبرمجة ومبنية على ساعات التشغيل الفعلية وتوصيات المصنع، تضمن استبدال القطع المستهلكة في وقتها المناسب وإجراء عمليات التشحيم والمعايرة بدقة متناهية.',
        en: 'Unplanned downtime drains profitability. We establish structured PM and predictive maintenance schedules tailored to running hours and OEM tolerances—replacing wear parts right on time.',
      },
      images: [
        {
          src: '/images/maintenance_and_operation/5978737632046943527.jpg',
          alt: { ar: 'خطط الصيانة الوقائية والتنبؤية', en: 'Predictive & Preventive Maintenance Planning' },
        },
      ],
      reverse: true,
    },
    {
      title: { ar: 'الدعم الفني المباشر لحالات الطوارئ', en: 'Live Emergency Engineering Support' },
      description: {
        ar: 'عند حدوث عطل معقد يوقف العمل، يكون خبراؤنا متاحين عبر جلسات اتصال فيديو واتصال مباشر لدراسة المؤشرات والرموز الصادرة عن لوحات التحكم وإرشاد الفريق الميداني خطوة بخطوة حتى إعادة النظام إلى الخدمة بأمان.',
        en: 'When critical breakdowns halt operations, our specialists join live video diagnostic sessions to interpret PLC fault codes and step field teams safely back to full production.',
      },
      images: [
        {
          src: '/images/maintenance_and_operation/5978737632046943528.jpg',
          alt: { ar: 'الدعم الفني المباشر لحالات الطوارئ', en: 'Live Technical Emergency Support' },
        },
      ],
      reverse: false,
    },
    {
      title: { ar: 'تحليل أسباب الانهيار الجذري (RCA)', en: 'Root Cause Failure Analysis (RCA)' },
      description: {
        ar: 'إصلاح العطل السطحي لا يمنع تكراره. نجري تحقيقات هندسية معمقة لتحديد السبب الجذري لانهيار المكونات (Root Cause Analysis)، ونقدم توصيات هندسية وتعديلات تشغيلية تضمن استئصال المشكلة نهائياً ومنع تكرارها مستقبلاً.',
        en: 'Treating symptoms never stops recurring failures. We perform rigorous Root Cause Analysis (RCA) on damaged assemblies and modify operating parameters so the failure never comes back.',
      },
      images: [
        {
          src: '/images/maintenance_and_operation/5978737632046943529.jpg',
          alt: { ar: 'تحليل أسباب الأعطال الجذري RCA', en: 'Root Cause Failure Analysis' },
        },
      ],
      reverse: true,
    },
  ],
};

export default function OnlineMaintenanceService() {
  return <ServiceDetailView data={maintenanceData} sectionKey="service_maintenance" />;
}
