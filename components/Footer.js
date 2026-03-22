// components/Footer.js
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 py-20 px-6 mt-auto">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
        
        {/* โลโก้ใหญ่ */}
        <div className="flex flex-col gap-4">
          <span className="p-4 bg-pink-600 rounded-3xl text-3xl text-white font-black inline-block self-start">⚡TEP</span>
          <p className="text-sm text-slate-400 max-w-sm leading-relaxed">ตึกไฟฟ้า สาขาวิชาครุศาสตร์อุตสาหกรรมไฟฟ้า คณะครุศาสตร์อุตสาหกรรม มทร.อีสาน ขอนแก่น</p>
        </div>

        {/* ข้อมูลติดต่อ */}
        <div>
          <h4 className="font-bold text-lg text-white mb-5 border-b-2 border-pink-600 pb-2 inline-block">ติดต่อเรา</h4>
          <p className="text-sm leading-relaxed">เลขที่ 150 ถ.ศรีจันทร์ ต.ในเมือง อ.เมือง จ.ขอนแก่น 40000</p>
          <p className="text-sm mt-3 font-semibold text-white">เบอร์โทร: [เบอร์สาขา]</p>
        </div>

        {/* ส่วนท้ายสุด */}
        <div>
          <h4 className="font-bold text-lg text-white mb-5 border-b-2 border-pink-600 pb-2 inline-block">ลิขสิทธิ์</h4>
          <p className="text-sm leading-relaxed">© 2026 สาขาวิชาครุศาสตร์อุตสาหกรรมไฟฟ้า มทร.อีสาน ขอนแก่น</p>
          <p className="text-xs text-slate-500 mt-2 font-mono">100% Jamstack Powered by Next.js & Som</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;