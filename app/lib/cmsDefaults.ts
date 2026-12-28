export interface SiteSettingsRecord {
  id: string;
  brand_name_ar: string;
  brand_name_en: string;
  brand_sub_ar: string;
  brand_sub_en: string;
  logo_url: string | null;
  logo_path: string | null;
  hero_image_url: string | null;
  hero_image_path: string | null;
  og_image_url: string | null;
  og_image_path: string | null;
  seo_title_ar: string;
  seo_title_en: string;
  seo_description_ar: string;
  seo_description_en: string;
  seo_keywords: string;
  default_language: 'ar' | 'en';
  footer_copyright_ar: string;
  footer_copyright_en: string;
  updated_at?: string;
}

export interface SiteContentRecord {
  key: string;
  page_group: string;
  label_ar: string;
  value_ar: string;
  value_en: string;
  updated_at?: string;
}

export interface ContactInfoRecord {
  id: string;
  type: 'whatsapp' | 'email' | 'phone' | 'address' | 'hours' | 'social' | 'other';
  label_ar: string;
  label_en: string;
  value: string;
  url: string | null;
  is_visible: boolean;
  sort_order: number;
  updated_at?: string;
}

export interface ServiceRecord {
  id: string;
  slug: string;
  title_ar: string;
  title_en: string;
  description_ar: string;
  description_en: string;
  icon_key: string;
  href: string;
  image_url: string | null;
  image_path: string | null;
  sort_order: number;
  is_visible: boolean;
  updated_at?: string;
}

export interface ProjectRecord {
  id: string;
  category_key: string;
  category_label_ar: string;
  category_label_en: string;
  metric_badge_ar: string;
  metric_badge_en: string;
  title_ar: string;
  title_en: string;
  description_ar: string;
  description_en: string;
  tags: string[];
  service_value: string;
  image_url: string | null;
  image_path: string | null;
  gallery_urls: string[];
  sort_order: number;
  is_visible: boolean;
  updated_at?: string;
}

export interface EngineeringToolRecord {
  id: string;
  tool_key: string;
  title_ar: string;
  title_en: string;
  description_ar: string;
  description_en: string;
  input_label_ar: string;
  input_label_en: string;
  placeholder_ar: string;
  placeholder_en: string;
  button_label_ar: string;
  button_label_en: string;
  result_label_ar: string;
  result_label_en: string;
  unit_label_ar: string;
  unit_label_en: string;
  formula_divisor: number;
  formula_mode: 'divide_round' | 'divide_ceil' | 'custom_link';
  custom_url: string | null;
  is_visible: boolean;
  sort_order: number;
  updated_at?: string;
}

export interface CommentRecord {
  id: string;
  author_name: string;
  author_role: string | null;
  content: string;
  rating: number;
  is_approved: boolean;
  created_at: string;
}

export interface SiteVisitRecord {
  id: string;
  page_path: string;
  visitor_id: string;
  visited_at: string;
}

export interface ActivityLogRecord {
  id: string;
  admin_email: string;
  action: string;
  section: string;
  summary: string;
  created_at: string;
}

export const DEFAULT_SITE_SETTINGS: SiteSettingsRecord = {
  id: 'main',
  brand_name_ar: 'معيار',
  brand_name_en: 'miyar',
  brand_sub_ar: 'للحلول الهندسية والبرمجية',
  brand_sub_en: 'Engineering & Software Solutions',
  logo_url: '/icon-192.png',
  logo_path: null,
  hero_image_url: '/paper.webp',
  hero_image_path: null,
  og_image_url: '/og-image.jpg',
  og_image_path: null,
  seo_title_ar: 'معيار | للحلول الهندسية والبرمجية المتكاملة - miyar',
  seo_title_en: 'miyar | Integrated Engineering & Software Solutions',
  seo_description_ar:
    'مؤسسة معيار (miyar) - خبراء في تقديم الحلول الهندسية والبرمجية المتكاملة: تصميم أنظمة المباني (MEP)، دراسة وتوريد خطوط الإنتاج، تصنيع قطع الغيار، وتصميم وتطوير مواقع الويب.',
  seo_description_en:
    'miyar Institution delivers integrated engineering and software solutions across building systems (MEP), production lines, custom parts, and web development.',
  seo_keywords:
    'معيار, miyar, مؤسسة معيار, حلول هندسية, تصميم مواقع الويب, أنظمة MEP, خطوط إنتاج, استشارات ميكانيكية, قطع غيار مخصصة, صيانة عن بعد',
  default_language: 'ar',
  footer_copyright_ar: 'مؤسسة معيار للحلول الهندسية والبرمجية. جميع الحقوق محفوظة.',
  footer_copyright_en: 'miyar Institution for Engineering & Software Solutions. All rights reserved.',
};

export const DEFAULT_SITE_CONTENTS: SiteContentRecord[] = [
  // Home Hero
  {
    key: 'heroTitleStart',
    page_group: 'home',
    label_ar: 'العنوان الرئيسي - البداية',
    value_ar: 'حلول هندسية متكاملة لضمان',
    value_en: 'Integrated Engineering Solutions for',
  },
  {
    key: 'heroTitleHighlight',
    page_group: 'home',
    label_ar: 'العنوان الرئيسي - الجزء المميز',
    value_ar: 'الكفاءة والجودة.',
    value_en: 'Efficiency & Quality.',
  },
  {
    key: 'heroDescription',
    page_group: 'home',
    label_ar: 'الوصف الرئيسي في الواجهة',
    value_ar:
      'مؤسسة معيار بقيادة المهندس / حمزة متخصصة في تقديم الحلول الهندسية المتكاملة في مجالات أنظمة المباني وخطوط الإنتاج، ننهض بمشاريعك بحلول مبتكرة وعملية.',
    value_en:
      'miyar Institution, led by Eng. Hamza, specializes in delivering integrated engineering solutions across building systems and production lines, empowering your projects with innovative and practical solutions.',
  },
  {
    key: 'heroCtaPrimary',
    page_group: 'home',
    label_ar: 'نص الزر الرئيسي',
    value_ar: 'استشارة مجانية',
    value_en: 'Free Consultation',
  },
  {
    key: 'heroCtaSecondary',
    page_group: 'home',
    label_ar: 'نص الزر الثانوي',
    value_ar: 'تصفح خدماتنا',
    value_en: 'Browse Services',
  },

  // About
  {
    key: 'aboutTag',
    page_group: 'about',
    label_ar: 'وسم قسم من نحن',
    value_ar: 'من نحن',
    value_en: 'About Us',
  },
  {
    key: 'aboutHeading',
    page_group: 'about',
    label_ar: 'عنوان قسم من نحن',
    value_ar: 'نؤمن أن كل مشكلة هندسية لها حل ذكي',
    value_en: 'We believe every engineering challenge has a smart solution',
  },
  {
    key: 'aboutDescription',
    page_group: 'about',
    label_ar: 'نبذة من نحن',
    value_ar:
      'نحن فريق هندسي بقيادة مهندس ميكانيكي متخصص، نمتلك خبرة واسعة في أنظمة التكييف والتهوية (HVAC)، أنظمة مكافحة الحريق، الأنظمة الصحية، وأنظمة السلامة. مهمتنا هي الوصول للحل بأعلى كفاءة وأقل تكلفة.',
    value_en:
      'We are an engineering team led by a specialized mechanical engineer, possessing extensive expertise in HVAC, firefighting systems, plumbing, and safety standards. Our mission is to achieve the best solution with highest efficiency and lowest cost.',
  },

  // Services Headings
  {
    key: 'servicesTag',
    page_group: 'services',
    label_ar: 'وسم قسم الخدمات',
    value_ar: 'خدماتنا',
    value_en: 'Our Services',
  },
  {
    key: 'servicesHeading',
    page_group: 'services',
    label_ar: 'عنوان قسم الخدمات',
    value_ar: 'الحلول الهندسية والبرمجية الشاملة',
    value_en: 'Comprehensive Engineering & Software Solutions',
  },
  {
    key: 'clickToBrowse',
    page_group: 'services',
    label_ar: 'نص زر بطاقة الخدمة',
    value_ar: 'حول الخدمة',
    value_en: 'About Service',
  },

  // Tools Headings
  {
    key: 'toolsTag',
    page_group: 'tools',
    label_ar: 'وسم الأدوات الهندسية',
    value_ar: 'أدوات هندسية',
    value_en: 'Engineering Tools',
  },
  {
    key: 'toolsHeading',
    page_group: 'tools',
    label_ar: 'عنوان الأدوات الهندسية',
    value_ar: 'حاسبات سريعة لتقدير الأحمال',
    value_en: 'Quick Load Estimation Calculators',
  },
  {
    key: 'toolsSubtitle',
    page_group: 'tools',
    label_ar: 'وصف الأدوات الهندسية',
    value_ar: 'استخدم هذه الأدوات كتقدير مبدئي قبل الاستشارة الهندسية.',
    value_en: 'Use these tools as preliminary estimates prior to detailed engineering review.',
  },

  // Portfolio Headings & Metrics
  {
    key: 'portfolioTag',
    page_group: 'portfolio',
    label_ar: 'وسم سجل الإنجازات',
    value_ar: 'سجل الإنجازات',
    value_en: 'Track Record',
  },
  {
    key: 'portfolioHeading',
    page_group: 'portfolio',
    label_ar: 'عنوان سجل الإنجازات',
    value_ar: 'مشاريع منجزة بمعايير هندسية ورقمية دقيقة',
    value_en: 'Delivered Projects Built to Engineering & Digital Precision',
  },
  {
    key: 'portfolioSubtitle',
    page_group: 'portfolio',
    label_ar: 'وصف سجل الإنجازات',
    value_ar:
      'نماذج مختارة من المشاريع الصناعية، أنظمة المباني، والمنصات الرقمية التي أنجزناها لعملائنا بنتائج قابلة للقياس.',
    value_en:
      'Selected industrial, building systems, and digital platform projects delivered with measurable operational impact.',
  },
  {
    key: 'portfolioStat1Value',
    page_group: 'portfolio',
    label_ar: 'إحصائية 1 - الرقم',
    value_ar: '+45',
    value_en: '45+',
  },
  {
    key: 'portfolioStat1Label',
    page_group: 'portfolio',
    label_ar: 'إحصائية 1 - الوصف',
    value_ar: 'مشروعاً هندسياً وبرمجياً منجزاً',
    value_en: 'Delivered Engineering & Web Projects',
  },
  {
    key: 'portfolioStat2Value',
    page_group: 'portfolio',
    label_ar: 'إحصائية 2 - الرقم',
    value_ar: '99%',
    value_en: '99%',
  },
  {
    key: 'portfolioStat2Label',
    page_group: 'portfolio',
    label_ar: 'إحصائية 2 - الوصف',
    value_ar: 'التزام بأكواد السلامة والجودة',
    value_en: 'Safety & Code Compliance',
  },
  {
    key: 'portfolioStat3Value',
    page_group: 'portfolio',
    label_ar: 'إحصائية 3 - الرقم',
    value_ar: '35%',
    value_en: '35%',
  },
  {
    key: 'portfolioStat3Label',
    page_group: 'portfolio',
    label_ar: 'إحصائية 3 - الوصف',
    value_ar: 'متوسط تحسين كفاءة التشغيل',
    value_en: 'Avg. Operational Efficiency Gain',
  },
  {
    key: 'portfolioStat4Value',
    page_group: 'portfolio',
    label_ar: 'إحصائية 4 - الرقم',
    value_ar: '24/7',
    value_en: '24/7',
  },
  {
    key: 'portfolioStat4Label',
    page_group: 'portfolio',
    label_ar: 'إحصائية 4 - الوصف',
    value_ar: 'دعم وتشخيص هندسي مستمر',
    value_en: 'Continuous Technical Support',
  },

  // Contact Headings
  {
    key: 'contactTag',
    page_group: 'contact',
    label_ar: 'وسم قسم التواصل',
    value_ar: 'تواصل معنا',
    value_en: 'Get In Touch',
  },
  {
    key: 'contactHeading',
    page_group: 'contact',
    label_ar: 'عنوان قسم التواصل',
    value_ar: 'جاهزون لمناقشة مشروعك القادم',
    value_en: 'Ready to Discuss Your Next Project',
  },
  {
    key: 'contactDesc',
    page_group: 'contact',
    label_ar: 'وصف قسم التواصل',
    value_ar:
      'سواء كنت بحاجة إلى استشارة سريعة، تصميم نظام متكامل، أو تحسين خطوط الإنتاج، نحن هنا لتقديم الدعم الهندسي الموثوق.',
    value_en:
      'Whether you require an immediate technical consultation, a turnkey MEP design, or production line optimization, our engineers are ready.',
  },
  {
    key: 'orderFormTitle',
    page_group: 'contact',
    label_ar: 'عنوان نموذج طلب الخدمة',
    value_ar: 'طلب خدمة',
    value_en: 'Request a Service',
  },
  {
    key: 'submitOrderButton',
    page_group: 'contact',
    label_ar: 'نص زر إرسال الطلب',
    value_ar: 'إرسال الطلب',
    value_en: 'Submit Request',
  },

  // Legal Pages
  {
    key: 'privacyPolicyTitle',
    page_group: 'legal',
    label_ar: 'عنوان سياسة الخصوصية',
    value_ar: 'سياسة الخصوصية',
    value_en: 'Privacy Policy',
  },
  {
    key: 'privacyPolicyBody',
    page_group: 'legal',
    label_ar: 'محتوى سياسة الخصوصية',
    value_ar:
      'نحن في مؤسسة معيار (miyar) نحترم خصوصيتك بالكامل. لا يجمع هذا الموقع بيانات شخصية تلقائية أو حسابات مستخدمين. المعلومات التي ترسلها عبر نموذج طلب الخدمة يتم توجيهها مباشرة بإرادتك عبر تطبيق واتساب أو تطبيق البريد الإلكتروني الخاص بك.\n\nيستخدم الموقع ذاكرة المتصفح المحلية فقط لحفظ تفضيلات العرض مثل اللغة والوضع الداكن وإعدادات تسهيل الوصول.',
    value_en:
      'At miyar, we fully respect your privacy. This website does not require user accounts or automatically harvest personal profiles. Details submitted in the service request form are transmitted directly via your chosen WhatsApp or email client.\n\nBrowser localStorage is only used for display preferences such as language, theme, and accessibility settings.',
  },
  {
    key: 'termsOfUseTitle',
    page_group: 'legal',
    label_ar: 'عنوان شروط الاستخدام',
    value_ar: 'شروط الاستخدام',
    value_en: 'Terms of Use',
  },
  {
    key: 'termsOfUseBody',
    page_group: 'legal',
    label_ar: 'محتوى شروط الاستخدام',
    value_ar:
      'الحاسبات السريعة الموجودة في الموقع مخصصة للتقدير الأولي والإرشادي فقط، ولا تغني عن الدراسة الهندسية التفصيلية والمراجعة الموقعية المعتمدة حسب الأكواد الهندسية (ASHRAE, NFPA).\n\nتخضع جميع المشاريع الهندسية والبرمجية لعرض فني ومالي رسمي يتفق عليه الطرفان قبل التنفيذ.',
    value_en:
      'The quick estimation tools on this site provide preliminary estimates only and do not substitute formal engineering design or code compliance checks (ASHRAE, NFPA).\n\nAll engineering and software development deliveries are governed by a formal scope and commercial agreement.',
  },
];

export const DEFAULT_CONTACT_INFO: ContactInfoRecord[] = [
  {
    id: 'default-whatsapp',
    type: 'whatsapp',
    label_ar: 'واتساب',
    label_en: 'WhatsApp',
    value: '+249 11 661 3320',
    url: 'https://wa.me/249116613320',
    is_visible: true,
    sort_order: 1,
  },
  {
    id: 'default-email',
    type: 'email',
    label_ar: 'البريد الإلكتروني',
    label_en: 'Email',
    value: 'hamzaelzain.eng@gmail.com',
    url: 'mailto:hamzaelzain.eng@gmail.com',
    is_visible: true,
    sort_order: 2,
  },
  {
    id: 'default-hours',
    type: 'hours',
    label_ar: 'ساعات العمل',
    label_en: 'Working Hours',
    value: 'السبت - الخميس: 8:00 صباحاً - 6:00 مساءً',
    url: null,
    is_visible: true,
    sort_order: 3,
  },
];

export const DEFAULT_SERVICES: ServiceRecord[] = [
  {
    id: 'default-mep',
    slug: 'mep',
    title_ar: 'تصميم أنظمة MEP',
    title_en: 'MEP Systems Design',
    description_ar: 'تصميم أنظمة التكييف والتهوية (HVAC)، مكافحة الحريق (Firefighting)، الأنظمة الصحية، والسلامة.',
    description_en: 'Design of HVAC, Firefighting, Plumbing, and Life Safety systems with precision and global codes.',
    icon_key: 'mep',
    href: '/services/mep',
    image_url: '/images/Profile/mep.jpg',
    image_path: null,
    sort_order: 1,
    is_visible: true,
  },
  {
    id: 'default-prod',
    slug: 'production-lines',
    title_ar: 'خطوط الإنتاج',
    title_en: 'Production Lines',
    description_ar: 'تصميم وتطوير خطوط الإنتاج، تحليل الأعطال وإيجاد الحلول الجبرية لتحسين كفاءة التشغيل.',
    description_en: 'Design and optimization of production lines, breakdown troubleshooting, and enhancing operational efficiency.',
    icon_key: 'production',
    href: '/services/production-lines',
    image_url: '/images/Profile/production_lines.jpg',
    image_path: null,
    sort_order: 2,
    is_visible: true,
  },
  {
    id: 'default-parts',
    slug: 'custom-parts',
    title_ar: 'تصميم أجزاء مخصصة',
    title_en: 'Custom Parts Design',
    description_ar: 'تصميم قطع ميكانيكية حسب الطلب وتعديل تصميمات قائمة لحل مشاكل فنية.',
    description_en: 'On-demand mechanical component CAD design and modifying existing parts to solve technical failures.',
    icon_key: 'parts',
    href: '/services/custom-parts',
    image_url: '/images/Profile/custom_parts.jpg',
    image_path: null,
    sort_order: 3,
    is_visible: true,
  },
  {
    id: 'default-consulting',
    slug: 'consulting',
    title_ar: 'الاستشارات الهندسية',
    title_en: 'Engineering Consulting',
    description_ar: 'مراجعة التصميمات بدقة، تقديم حلول فنية للمشاكل الهندسية ودعم المشاريع بالخبرات.',
    description_en: 'Detailed technical plan auditing, providing engineering solutions to complex site problems and expert advisory.',
    icon_key: 'consulting',
    href: '/services/consulting',
    image_url: '/images/Profile/consultancy.jpg',
    image_path: null,
    sort_order: 4,
    is_visible: true,
  },
  {
    id: 'default-maintenance',
    slug: 'online-maintenance',
    title_ar: 'الصيانة والتشغيل',
    title_en: 'Maintenance & Operations',
    description_ar: 'تشخيص الأعطال المعقدة عن بعد، دعم فني مباشر فعال، ومتابعة تشغيل الأنظمة.',
    description_en: 'Remote diagnostic support for complex breakdowns, proactive technical guidance, and operational uptime.',
    icon_key: 'maintenance',
    href: '/services/online-maintenance',
    image_url: '/images/Profile/maintenance.jpg',
    image_path: null,
    sort_order: 5,
    is_visible: true,
  },
  {
    id: 'default-electrical',
    slug: 'electrical',
    title_ar: 'هندسة الكهرباء',
    title_en: 'Electrical Engineering',
    description_ar:
      'تصميم الأنظمة الكهربائية للمباني، أنظمة التيار الخفيف (ELV)، الأنظمة الصناعية، الطاقة البديلة، ودراسات وتحليل الشبكات الكهربائية.',
    description_en:
      'Building electrical design, ELV systems, industrial power systems, renewable energy, and electrical engineering studies.',
    icon_key: 'electrical',
    href: '/services/electrical',
    image_url: null,
    image_path: null,
    sort_order: 6,
    is_visible: true,
  },
  {
    id: 'default-software',
    slug: 'software',
    title_ar: 'تطوير و تصميم مواقع الويب',
    title_en: 'Web Design & Development',
    description_ar:
      'نُحوّل أفكارك إلى مواقع ويب احترافية تجمع بين التصميم العصري والبرمجة المتقنة؛ لنمنح مشروعك واجهة رقمية سريعة، متجاوبة، ومصممة خصيصاً لتحقيق النمو والتميز.',
    description_en:
      'Transforming your vision into high-performing websites blending modern UI/UX with clean code; giving your enterprise a fast, responsive digital presence built for growth.',
    icon_key: 'software',
    href: '/services/software',
    image_url: '/images/Profile/Software.jpg',
    image_path: null,
    sort_order: 7,
    is_visible: true,
  },
];

export const DEFAULT_PROJECTS: ProjectRecord[] = [
  {
    id: 'default-p1',
    category_key: 'mep',
    category_label_ar: 'أنظمة المباني والتكييف',
    category_label_en: 'MEP & HVAC',
    metric_badge_ar: 'وفر طاقة 28%',
    metric_badge_en: '28% Energy Saved',
    title_ar: 'تصميم أنظمة التكييف لمجمع تجاري',
    title_en: 'HVAC Design for Commercial Complex',
    description_ar:
      'حساب الأحمال الحرارية التفصيلية وتوزيع مجاري الهواء لأنظمة الشيلر والباكج وفق معايير ASHRAE لمجمع تجاري متعدد الطوابق.',
    description_en:
      'Detailed cooling load calculations and duct network layout for chiller and packaged units under ASHRAE standards for a multi-story complex.',
    tags: ['ASHRAE', 'HVAC', 'Chillers', 'BIM'],
    service_value: 'تصميم أنظمة MEP',
    image_url: '/images/mep/5978737632046943510.jpg',
    image_path: null,
    gallery_urls: [],
    sort_order: 1,
    is_visible: true,
  },
  {
    id: 'default-p2',
    category_key: 'industrial',
    category_label_ar: 'خطوط الإنتاج والأتمتة',
    category_label_en: 'Production Automation',
    metric_badge_ar: 'تقليل التوقف 35%',
    metric_badge_en: '-35% Downtime',
    title_ar: 'تطوير خط إنتاج وتعبئة أوتوماتيكي',
    title_en: 'Automated Packaging Line Optimization',
    description_ar:
      'إعادة تصميم منظومة النواقل ودمج الحساسات الذكية ولوحات التحكم لتقليل الأعطال ورفع الكفاءة الإنتاجية بنسبة 35%.',
    description_en:
      'Conveyor architecture redesign with smart sensor and PLC integration, cutting unplanned downtime and boosting throughput by 35%.',
    tags: ['Lean', 'PLC / Sensors', 'Takt Time', 'OSHA'],
    service_value: 'خطوط الإنتاج',
    image_url: '/images/production_lines/5978737632046943518.jpg',
    image_path: null,
    gallery_urls: [],
    sort_order: 2,
    is_visible: true,
  },
  {
    id: 'default-p3',
    category_key: 'mep',
    category_label_ar: 'أنظمة مكافحة الحريق',
    category_label_en: 'Fire Protection',
    metric_badge_ar: 'مطابق لـ NFPA',
    metric_badge_en: 'NFPA Compliant',
    title_ar: 'شبكة مكافحة الحريق لمستودعات مركزية',
    title_en: 'Fire Protection Network for Warehouses',
    description_ar:
      'تصميم شبكات الرشاشات الأوتوماتيكية ومحطة مضخات الحريق والحسابات الهيدروليكية الكاملة وفق متطلبات NFPA.',
    description_en:
      'Full hydraulic calculations, automatic sprinkler grid engineering, and fire pump station design compliant with NFPA codes.',
    tags: ['NFPA 13', 'NFPA 20', 'Hydraulics', 'Safety'],
    service_value: 'تصميم أنظمة MEP',
    image_url: '/images/mep/5978737632046943511.jpg',
    image_path: null,
    gallery_urls: [],
    sort_order: 3,
    is_visible: true,
  },
  {
    id: 'default-p4',
    category_key: 'software',
    category_label_ar: 'تطوير منصات الويب',
    category_label_en: 'Web Engineering',
    metric_badge_ar: 'سرعة فائقة SEO',
    metric_badge_en: 'High-Speed SEO',
    title_ar: 'منصة رقمية وموقع متكامل للشركات',
    title_en: 'Enterprise Corporate Web Platform',
    description_ar:
      'تصميم وبرمجة واجهة رقمية ثنائية اللغة سريعة الاستجابة ومتوافقة مع محركات البحث والربط المباشر مع قنوات خدمة العملاء.',
    description_en:
      'Bilingual, responsive web platform engineered with clean UI/UX, technical SEO architecture, and instant client conversion channels.',
    tags: ['Next.js', 'UI/UX', 'SEO', 'Bilingual'],
    service_value: 'تطوير و تصميم مواقع الويب',
    image_url: '/images/Profile/Software.jpg',
    image_path: null,
    gallery_urls: [],
    sort_order: 4,
    is_visible: true,
  },
];

export const DEFAULT_ENGINEERING_TOOLS: EngineeringToolRecord[] = [
  {
    id: 'default-hvac-tool',
    tool_key: 'hvac_capacity',
    title_ar: 'حاسبة حمل التكييف التقديري',
    title_en: 'HVAC Capacity Calculator',
    description_ar: 'احسب السعة التقريبية للمكيف المطلوبة بناءً على المساحة (يفترض ارتفاع قياسي).',
    description_en: 'Calculate approximate AC capacity required based on floor area (standard ceiling height).',
    input_label_ar: 'المساحة (متر مربع):',
    input_label_en: 'Area (square meters):',
    placeholder_ar: 'مثال: 50',
    placeholder_en: 'Example: 50',
    button_label_ar: 'احسب السعة',
    button_label_en: 'Calculate Capacity',
    result_label_ar: 'السعة التقديرية المطلوبة',
    result_label_en: 'Estimated Required Capacity',
    unit_label_ar: 'طن تبريد',
    unit_label_en: 'TR (Tons of Refrigeration)',
    formula_divisor: 12,
    formula_mode: 'divide_round',
    custom_url: null,
    is_visible: true,
    sort_order: 1,
  },
  {
    id: 'default-fire-tool',
    tool_key: 'fire_extinguisher',
    title_ar: 'حاسبة طفايات الحريق التقريبية',
    title_en: 'Fire Extinguisher Estimator',
    description_ar: 'احسب العدد التقريبي لطفايات الحريق اليدوية بناءً على المساحة.',
    description_en: 'Calculate approximate number of portable fire extinguishers based on area.',
    input_label_ar: 'المساحة الإجمالية للمكان (متر مربع):',
    input_label_en: 'Total Area (square meters):',
    placeholder_ar: 'مثال: 250',
    placeholder_en: 'Example: 250',
    button_label_ar: 'احسب العدد',
    button_label_en: 'Calculate Quantity',
    result_label_ar: 'العدد التقديري لطفايات الحريق',
    result_label_en: 'Estimated Fire Extinguishers',
    unit_label_ar: 'طفايات حريق (بودرة متعددة الأغراض)',
    unit_label_en: 'Fire Extinguishers (Multi-purpose Dry Powder)',
    formula_divisor: 200,
    formula_mode: 'divide_ceil',
    custom_url: null,
    is_visible: true,
    sort_order: 2,
  },
];
