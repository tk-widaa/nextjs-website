import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { AppProvider } from "./context/AppContext";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL } from "./lib/site";
import InstallAppBanner from "./components/InstallAppBanner";
import MotionProvider from "./components/MotionProvider";
import SplashScreen from "./components/SplashScreen";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
});

/*
  بيانات الميتا والمشاركة عبر وسائل التواصل (Open Graph / WhatsApp / Twitter):
  - تضمن ظهور شعار مؤسسة معيار (miyar) الرسمي بحجم ووضوح مثالي عند إرسال الرابط في واتساب وتطبيقات المحادثة.
  - تظهر عنوان الموقع والتعريف المختصر بأنشطة وخدمات المؤسسة.
*/
export const viewport: Viewport = {
  themeColor: "#051024",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "معيار | للحلول الهندسية والبرمجية المتكاملة - miyar",
    template: "%s",
  },
  description:
    "مؤسسة معيار (miyar) - خبراء في تقديم الحلول الهندسية والبرمجية المتكاملة: تصميم أنظمة المباني (MEP)، دراسة وتوريد خطوط الإنتاج، تصنيع قطع الغيار، وتصميم وتطوير مواقع الويب.",
  keywords: [
    "معيار",
    "miyar",
    "مؤسسة معيار",
    "حلول هندسية",
    "تصميم مواقع الويب",
    "برمجة مواقع",
    "أنظمة MEP",
    "خطوط إنتاج",
    "استشارات ميكانيكية",
    "قطع غيار مخصصة",
    "صيانة عن بعد",
  ],
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "miyar - مؤسسة معيار" }],
  creator: "miyar - مؤسسة معيار",
  publisher: "miyar - مؤسسة معيار",
  openGraph: {
    type: "website",
    locale: "ar_SA",
    alternateLocale: ["en_US"],
    url: SITE_URL,
    siteName: "معيار | miyar",
    title: "معيار | للحلول الهندسية والبرمجية المتكاملة - miyar",
    description:
      "مؤسسة معيار (miyar) - خبراء في تقديم الحلول الهندسية والبرمجية المتكاملة: تصميم أنظمة المباني (MEP)، خطوط الإنتاج، وتطوير وتصميم مواقع الويب.",
    images: [
      {
        url: "/og-image.jpg",
        width: 800,
        height: 800,
        alt: "شعار مؤسسة معيار - miyar للحلول الهندسية والبرمجية",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "معيار | للحلول الهندسية والبرمجية المتكاملة - miyar",
    description:
      "مؤسسة معيار (miyar) - خبراء في تقديم الحلول الهندسية والبرمجية المتكاملة: تصميم أنظمة المباني (MEP)، خطوط الإنتاج، وتطوير وتصميم مواقع الويب.",
    images: ["/og-image.jpg"],
  },
  appleWebApp: {
    capable: true,
    title: "MIYAR",
    statusBarStyle: "black-translucent",
    startupImage: [
      {
        url: "/splash-screen.png",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "معيار | miyar",
    alternateName: "miyar Engineering & Software Solutions",
    url: SITE_URL,
    logo: `${SITE_URL}/og-image.jpg`,
    image: `${SITE_URL}/og-image.jpg`,
    description:
      "مؤسسة معيار (miyar) - خبراء في تقديم الحلول الهندسية والبرمجية المتكاملة: تصميم أنظمة المباني (MEP)، خطوط الإنتاج، وتطوير وتصميم مواقع الويب.",
    email: "hamzaelzain.eng@gmail.com",
    telephone: "+249116613320",
    sameAs: ["https://wa.me/249116613320"],
  };

  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning className={`${cairo.variable}`}>
      <body className="min-h-screen flex flex-col font-sans bg-transparent text-foreground antialiased transition-colors duration-200">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AppProvider>
          <SplashScreen />
          <MotionProvider />
          {children}
          <InstallAppBanner />
        </AppProvider>
        <Analytics />
      </body>
    </html>
  );
}
