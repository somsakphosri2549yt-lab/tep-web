// app/page.js
import Link from 'next/link';

export default function Home() {
  
  // จำลองข้อมูลข่าว (ดึงรูปจริงจากเว็บสาขามาพรีวิว!)
  const TEPNews = [
    { 
      id: 1, 
      title: "ประกาศผลการคัดเลือกนักศึกษาใหม่รอบรับตรง 2567", 
      date: "15 มี.ค. 2567", 
      image: "https://tep.fte.rmuti.ac.th/wp-content/uploads/2023/07/หัวหน้าสาขา2.png" 
    },
    { 
      id: 2, 
      title: "โครงการห้องเรียนนี้เพื่อน้องรุ่นที่ 16: ต้อนรับน้อง TEP1N #19", 
      date: "01 มี.ค. 2567", 
      image: "https://tep.fte.rmuti.ac.th/wp-content/uploads/2025/06/S__24903690_0.jpg"
    },
    { 
      id: 3, 
      title: "ขอเชิญร่วมงานสัมมนาทิศทางอุตสาหกรรมไฟฟ้าในยุคดิจิทัล", 
      date: "20 ก.พ. 2567", 
      image: "https://tep.fte.rmuti.ac.th/wp-content/uploads/2025/06/S__24903692_0-1024x855.jpg"
    },
  ];

  // จำลองวิดีโอกิจกรรมสาขา
  const tepVideos = [
    { id: 'JzyaqS7jvc8', title: "ต้อนรับน้องTEP1N #19" },
    { id: 'gvzi9gcKHNM', title: "โครงการห้องเรียนนี้เพื่อน้อง รุ่นที่ 10" },
  ];

  return (
    <div className="flex flex-col gap-20 pb-20 font-sans">

      {/* --- HERO SECTION --- */}
      <section className="relative bg-pink-950 text-white py-24 px-6 overflow-hidden border-b-8 border-pink-600">
        {/* รูปตึกไฟฟ้าแบบจางๆ เป็นพื้นหลัง */}
        <img src="https://tep.fte.rmuti.ac.th/wp-content/themes/mh-newsdesk-lite/images/placeholder-content-list.jpg" alt="ตึกไฟฟ้า มทร. ขอนแก่น" className="absolute inset-0 w-full h-full object-cover opacity-20" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="inline-block px-4 py-1.5 bg-pink-600 rounded-full text-xs font-bold tracking-widest uppercase mb-4">ยินดีต้อนรับสู่ SMART GRID TEP</span>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight tracking-tighter">
            สาขาวิชา <span className="text-pink-400">ครุศาสตร์อุตสาหกรรมไฟฟ้า</span>
          </h1>
          <p className="text-xl text-pink-100 max-w-2xl mx-auto mb-10 leading-relaxed">
            สร้างครูช่างไฟฟ้ามืออาชีพ สู่ยุคดิจิทัล มหาวิทยาลัยเทคโนโลยีราชมงคลอีสาน ขอนแก่น
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/academic" className="px-8 py-3.5 bg-white text-pink-900 rounded-full font-bold hover:bg-pink-100 transition">รายละเอียดหลักสูตร</Link>
            <Link href="/contact" className="px-8 py-3.5 bg-pink-600 text-white rounded-full font-bold hover:bg-pink-700 transition">สมัครเรียนต่อ</Link>
          </div>
        </div>
      </section>


      {/* --- LATEST NEWS SECTION --- */}
      <main className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-4xl font-extrabold text-slate-950 tracking-tight">ข่าวกิจกรรมล่าสุด</h2>
          <Link href="/news" className="text-sm font-bold text-pink-700 hover:text-pink-900 transition">ดูข่าวทั้งหมด →</Link>
        </div>

        {/* จัดการองค์ประกอบข่าวให้เป็นระเบียบและสวย (News Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEPNews.map((news) => (
            <article key={news.id} className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl transition-shadow duration-300 group flex flex-col">
              <img src={news.image} alt={news.title} className="h-60 w-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-sm font-bold text-pink-600">{news.date}</span>
                <h3 className="text-xl font-bold mt-2.5 mb-5 text-slate-800 leading-tight group-hover:text-pink-700 transition flex-grow">{news.title}</h3>
                <Link href={`/news/${news.id}`} className="inline-block w-full py-3 bg-slate-900 text-white rounded-xl text-center font-bold hover:bg-pink-700 transition mt-auto">
                  อ่านรายละเอียด
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>


      {/* --- ACTIVITIES & VIDEOS SECTION --- */}
      <section className="bg-white py-20 px-6 border-t border-slate-100 shadow-inner">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-extrabold text-slate-950 tracking-tight text-center mb-12">วิดีโอกิจกรรมสาขา</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {tepVideos.map((video) => (
              <div key={video.id} className="bg-pink-50 p-6 rounded-3xl shadow-inner border border-pink-100 transition hover:border-pink-300 hover:shadow-lg">
                <h4 className="text-lg font-bold text-slate-800 mb-4">{video.title}</h4>
                <div className="aspect-video bg-slate-200 rounded-2xl overflow-hidden shadow-md">
                  {/* แสดง YouTube Embed จริงๆ */}
                  <iframe 
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title={video.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}