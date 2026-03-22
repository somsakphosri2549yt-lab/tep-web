// app/layout.js
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// --- ✅ ติดป้าย SEO ให้ GOOGLE อ่านง่าย เรียบร้อยครบถ้วน ---
export const metadata = {
  title: 'สาขาวิชาครุศาสตร์อุตสาหกรรมไฟฟ้า มทร.อีสาน ขอนแก่น (TEP) - สร้างครูช่างไฟมืออาชีพ',
  description: 'เว็บไซต์ทางการ สาขาวิชาครุศาสตร์อุตสาหกรรมไฟฟ้า (TEP) คณะครุศาสตร์อุตสาหกรรม มหาวิทยาลัยเทคโนโลยีราชมงคลอีสาน วิทยาเขตขอนแก่น (RMUTI Khon Kaen) สร้างครูช่างไฟฟ้ามืออาชีพสู่ยุคดิจิทัล',
  keywords: ['ครุศาสตร์ไฟฟ้า ขอนแก่น', 'มทร.อีสาน ไฟฟ้า', 'TEP RMUTI', 'ครูช่างไฟฟ้า', 'เรียนไฟฟ้า ขอนแก่น', 'ปวช. ไฟฟ้า ขอนแก่น', 'ปริญญาตรี ไฟฟ้า ขอนแก่น'],
  openGraph: {
    title: 'TEP RMUTI ขอนแก่น - สร้างครูช่างไฟมืออาชีพ สู่ยุคดิจิทัล',
    description: 'ร่วมเป็นส่วนหนึ่งกับเรา สาขาครุศาสตร์อุตสาหกรรมไฟฟ้า มทร.อีสาน ขอนแก่น',
    url: 'https://tep.fte.rmuti.ac.th',
    siteName: 'TEP RMUTI Khon Kaen',
    images: [
      {
        // รูปนี้จะโชว์เวลาแชร์ลิงก์ (หามาใส่ใน public/images/og-image.png)
        url: 'https://tep.fte.rmuti.ac.th/wp-content/uploads/2023/07/หัวหน้าสาขา2.png',
        width: 1200,
        height: 630,
        alt: 'ภาพหน้าปก สาขาครุศาสตร์อุตสาหกรรมไฟฟ้า มทร.อีสาน ขอนแก่น',
      },
    ],
    locale: 'th_TH',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      {/* ใช้ flex flex-col min-h-screen เพื่อให้ Footer อยู่ท้ายหน้าเสมอแม้เนื้อหาน้อย */}
      <body className="flex flex-col min-h-screen bg-pink-50 text-slate-900">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}