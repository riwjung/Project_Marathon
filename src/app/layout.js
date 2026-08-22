import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";

export const metadata = {
  title: "CMU Marathon 2026 | วิ่งสู่ดอย ณ มหาวิทยาลัยเชียงใหม่",
  description:
    "เว็บไซต์ทางการ CMU Marathon 2026 — ลงทะเบียนวิ่ง Fun Run / Mini / Half / Full Marathon บนเส้นทางสวยที่สุดในเชียงใหม่",
  icons: {
    icon: "/hero/logo.jpg",
    shortcut: "/hero/logo.jpg",
    apple: "/hero/logo.jpg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <head>
        {/* ฟอนต์ไทย: โหลดผ่าน <link> เพื่อไม่ให้ build ต้องต่อเน็ตไป Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased flex min-h-screen flex-col">
        {/* องค์ประกอบเชิงโต้ตอบที่ใช้ร่วมทุกหน้า */}
        <ScrollProgress />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
