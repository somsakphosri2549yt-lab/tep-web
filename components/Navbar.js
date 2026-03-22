// components/Navbar.js
"use client"; // จำเป็นสำหรับระบบ App Router ของ Next.js

import Link from 'next/link';
import { useState } from 'react';

const Navbar = () => {
  // สร้างสถานะสำหรับเปิด-ปิดเมนูบนมือถือ
  const [isOpen, setIsOpen] = useState(false);

  // ข้อมูลเมนูหลัก (ขอปุ่มทุกอย่างอยู่ครบ!)
  const menuItems = [
    { name: "หน้าหลัก", href: "/" },
    { name: "เกี่ยวกับสาขา", href: "/about" },
    { name: "หลักสูตร", href: "/academic" },
    { name: "ข่าวกิจกรรม", href: "/news" },
    { name: "รางวัลเกียรติคุณ", href: "/awards" },
    { name: "ติดต่อเรา", href: "/contact" },
  ];

  return (
    <nav className="bg-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* โลโก้ TEP */}
        <Link href="/" className="flex items-center gap-3">
          <span className="p-3 bg-pink-600 rounded-2xl text-2xl text-white font-black animate-pulse">⚡TEP</span>
          <div className="flex flex-col">
            <span className="text-xl md:text-2xl font-black text-pink-700 tracking-tight">ครุศาสตร์ไฟฟ้า</span>
            <span className="text-xs text-slate-500">มทร.อีสาน ขอนแก่น</span>
          </div>
        </Link>

        {/* เมนูหลักบนคอม (Hidden on mobile) */}
        <div className="hidden md:flex items-center gap-1.5 bg-slate-100 p-1 rounded-full border border-slate-200">
          {menuItems.map((item) => (
            <Link 
              key={item.name} 
              href={item.href}
              className="px-5 py-2.5 rounded-full text-sm font-semibold text-slate-700 hover:bg-pink-100 hover:text-pink-800 transition duration-300"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* ปุ่ม Language & Mobile Menu */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-full border border-slate-200">
            <span className="px-3 py-1 bg-pink-600 rounded-full text-xs font-bold text-white">TH</span>
            <span className="px-3 py-1 text-xs font-bold text-slate-400 cursor-pointer">EN</span>
          </div>
          
          {/* ปุ่มเบอร์เกอร์เปิดเมนูบนมือถือ */}
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="md:hidden p-2.5 bg-slate-100 rounded-xl text-pink-700 hover:bg-pink-100"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* เมนูบนมือถือ (เด้งลงมาตอนกดปุ่มเบอร์เกอร์) */}
      {isOpen && (
        <div className="md:hidden bg-pink-50 px-6 py-4 border-t border-slate-100 animate-slide-down">
          {menuItems.map((item) => (
            <Link 
              key={item.name} 
              href={item.href}
              className="block py-3 px-4 rounded-xl text-sm font-semibold text-slate-700 hover:bg-pink-100 hover:text-pink-800 transition"
              onClick={() => setIsOpen(false)} // ปิดเมนูเมื่อคลิก
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;