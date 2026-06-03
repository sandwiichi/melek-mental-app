"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function PerjalananMental() {
  const router = useRouter();

  return (
    <div className="bg-background text-on-background font-body-md antialiased min-h-screen flex flex-col" style={{
      backgroundImage: "radial-gradient(circle at 15% 50%, rgba(167, 139, 250, 0.08), transparent 25%), radial-gradient(circle at 85% 30%, rgba(210, 235, 182, 0.08), transparent 25%)",
      backgroundAttachment: "fixed"
    }}>
      {/* Top Navigation / Header Area */}
      <header className="w-full px-container-margin py-6 max-w-7xl mx-auto flex justify-between items-start md:items-center">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-primary text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span>
            <span className="font-headline-md text-[24px] font-semibold text-primary tracking-tight">Melek Mental</span>
          </div>
          <h1 className="text-[28px] md:text-[40px] font-bold text-on-surface mt-4 tracking-tight">Perjalanan Mentalmu</h1>
          <p className="text-[16px] text-on-surface-variant mt-2 max-w-2xl">Lihat sejauh mana kamu telah melangkah sejak hari pertama.</p>
        </div>
        
        {/* Profile / Close Action */}
        <div className="flex items-center gap-4">
          <button onClick={() => router.push('/dashboard')} aria-label="Close Overview" className="p-2 rounded-full bg-surface-container hover:bg-surface-variant transition-colors">
            <span className="material-symbols-outlined text-on-surface-variant">close</span>
          </button>
        </div>
      </header>

      {/* Main Canvas */}
      <main className="flex-grow w-full px-container-margin py-md max-w-7xl mx-auto flex flex-col gap-md pb-xl">
        
        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-md">
          
          {/* Hero Summary (col-span-12) */}
          <section className="col-span-1 md:col-span-12 bg-white/60 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_0_rgba(103,75,181,0.05)] rounded-[2rem] p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
            {/* Decorative BG glow */}
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary-container rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-secondary-container rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
            
            <div className="flex-1 z-10 flex flex-col sm:flex-row gap-6 w-full">
              {/* Stat 1 */}
              <div className="bg-surface/80 rounded-2xl p-5 flex-1 shadow-sm border border-white/50">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-primary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_today</span>
                  </div>
                  <span className="font-label-md text-[14px] font-semibold text-on-surface-variant">Total Hari Berproses</span>
                </div>
                <div className="font-headline-xl text-[40px] font-bold text-primary tracking-tight">142<span className="text-[16px] text-on-surface-variant ml-2 font-normal">Hari</span></div>
              </div>
              
              {/* Stat 2 */}
              <div className="bg-surface/80 rounded-2xl p-5 flex-1 shadow-sm border border-white/50">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-secondary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>mood</span>
                  </div>
                  <span className="font-label-md text-[14px] font-semibold text-on-surface-variant">Mood Paling Sering</span>
                </div>
                <div className="font-headline-lg text-[32px] font-bold tracking-tight text-secondary">Damai</div>
              </div>
            </div>
            
            {/* AI Insight */}
            <div className="flex-1 z-10 bg-primary-fixed/30 rounded-2xl p-6 border border-primary-fixed-dim/50 flex gap-4 w-full md:w-auto">
              <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 shadow-sm">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
              </div>
              <div>
                <h3 className="font-label-md text-[14px] font-semibold text-on-primary-fixed-variant mb-1 uppercase tracking-wider">Insight Utama AI</h3>
                <p className="font-body-md text-[16px] text-on-surface leading-relaxed">Kamu telah menunjukkan peningkatan ketenangan sebesar <strong className="text-primary font-bold">25%</strong> dibandingkan bulan pertama bergabung.</p>
              </div>
            </div>
          </section>

          {/* Progress Timeline (col-span-8) */}
          <section className="col-span-1 md:col-span-8 bg-white/60 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_0_rgba(103,75,181,0.05)] rounded-[2rem] p-6 md:p-8 flex flex-col">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h2 className="font-headline-md text-[24px] font-semibold text-on-surface">Trajektori Mood</h2>
                <p className="font-body-md text-[16px] text-on-surface-variant mt-1">Awal Bergabung hingga Sekarang</p>
              </div>
              <div className="px-4 py-1.5 rounded-full bg-surface-container-high font-label-sm text-[12px] font-semibold text-on-surface-variant">
                6 Bulan Terakhir
              </div>
            </div>
            
            {/* Faux Chart Area */}
            <div className="relative w-full h-64 mt-4 flex items-end">
              {/* Y Axis Labels */}
              <div className="absolute left-0 top-0 bottom-8 flex flex-col justify-between font-label-sm text-[12px] font-semibold text-outline h-full">
                <span>Tinggi</span>
                <span>Netral</span>
                <span>Rendah</span>
              </div>
              
              {/* Grid Lines */}
              <div className="absolute left-12 right-0 top-2 bottom-8 flex flex-col justify-between h-full z-0">
                <div className="w-full border-t border-surface-variant/50"></div>
                <div className="w-full border-t border-surface-variant/50"></div>
                <div className="w-full border-t border-surface-variant/50"></div>
              </div>
              
              {/* Chart SVG Placeholder (Soft Area Chart) */}
              <div className="absolute left-12 right-0 bottom-8 top-2 z-10 rounded-t-xl overflow-hidden flex items-end" style={{ background: 'linear-gradient(180deg, rgba(167,139,250,0.2) 0%, rgba(251,249,242,0) 100%)' }}>
                <svg className="w-full h-full opacity-60" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <path d="M0,80 Q10,70 20,60 T40,50 T60,40 T80,30 T100,20 L100,100 L0,100 Z" fill="url(#grad1)" stroke="none"></path>
                  <path d="M0,80 Q10,70 20,60 T40,50 T60,40 T80,30 T100,20" fill="none" stroke="#a78bfa" strokeLinecap="round" strokeWidth="3"></path>
                  <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" style={{ stopColor: '#a78bfa', stopOpacity: 0.4 }}></stop>
                      <stop offset="100%" style={{ stopColor: '#a78bfa', stopOpacity: 0 }}></stop>
                    </linearGradient>
                  </defs>
                </svg>
                
                {/* Milestones */}
                <div className="absolute left-[20%] bottom-[38%] flex flex-col items-center group cursor-default">
                  <div className="w-3 h-3 rounded-full bg-primary border-2 border-surface shadow-sm"></div>
                  <div className="absolute top-4 opacity-0 group-hover:opacity-100 transition-opacity bg-inverse-surface text-inverse-on-surface font-label-sm text-[12px] font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap z-20 shadow-md">
                    Sesi Pertama
                  </div>
                </div>
                <div className="absolute left-[60%] bottom-[58%] flex flex-col items-center group cursor-default">
                  <div className="w-3 h-3 rounded-full bg-secondary border-2 border-surface shadow-sm"></div>
                  <div className="absolute top-4 opacity-0 group-hover:opacity-100 transition-opacity bg-inverse-surface text-inverse-on-surface font-label-sm text-[12px] font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap z-20 shadow-md">
                    Streak 14 Hari
                  </div>
                </div>
              </div>
              
              {/* X Axis Labels */}
              <div className="absolute left-12 right-0 bottom-0 flex justify-between font-label-sm text-[12px] font-semibold text-outline px-2">
                <span>Bulan 1</span>
                <span>Bulan 3</span>
                <span>Sekarang</span>
              </div>
            </div>
          </section>

          {/* 'Dulu vs Sekarang' Comparison (col-span-4) */}
          <section className="col-span-1 md:col-span-4 flex flex-col gap-md">
            <div className="bg-white/60 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_0_rgba(103,75,181,0.05)] rounded-[2rem] p-6 flex-1 flex flex-col">
              <h2 className="font-headline-md text-[24px] font-semibold text-on-surface mb-6">Dulu vs Sekarang</h2>
              <div className="flex flex-col gap-6 flex-grow">
                {/* Dulu */}
                <div className="relative pl-6 border-l-2 border-surface-variant">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-surface-variant border-4 border-surface"></div>
                  <span className="font-label-md text-[14px] font-semibold text-on-surface-variant block mb-2">Bulan Pertama</span>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-error-container/50 text-on-error-container rounded-full font-label-sm text-[12px] font-semibold">#Cemas</span>
                    <span className="px-3 py-1 bg-surface-container-highest text-on-surface-variant rounded-full font-label-sm text-[12px] font-semibold">#Lelah</span>
                    <span className="px-3 py-1 bg-tertiary-container/30 text-on-tertiary-container rounded-full font-label-sm text-[12px] font-semibold">#Overthinking</span>
                  </div>
                </div>
                
                {/* Sekarang */}
                <div className="relative pl-6 border-l-2 border-primary-fixed">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-surface shadow-[0_0_10px_rgba(103,75,181,0.4)]"></div>
                  <span className="font-label-md text-[14px] font-semibold text-primary block mb-2">Bulan Ini</span>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full font-label-sm text-[12px] font-semibold shadow-sm">#Tenang</span>
                    <span className="px-3 py-1 bg-primary-fixed text-on-primary-fixed-variant rounded-full font-label-sm text-[12px] font-semibold shadow-sm">#Bersyukur</span>
                    <span className="px-3 py-1 bg-surface-container-highest text-on-surface-variant rounded-full font-label-sm text-[12px] font-semibold">#Fokus</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Ringkasan Jurnal Minggu Ini (col-span-12) */}
          <section className="col-span-1 md:col-span-12 flex flex-col gap-md">
            <h2 className="font-headline-md text-[24px] font-semibold text-on-surface">Ringkasan Jurnal Minggu Ini</h2>
            
            {/* Weekly Insight Card */}
            <div className="bg-primary-fixed/20 backdrop-blur-xl border border-primary-fixed/30 shadow-[0_8px_32px_0_rgba(103,75,181,0.05)] rounded-[2rem] p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>insights</span>
              </div>
              <div>
                <p className="font-body-lg text-[18px] text-on-surface">Minggu ini kamu lebih banyak bercerita tentang Keseimbangan Kerja. Kebanyakan jurnalmu ditulis di Malam Hari.</p>
              </div>
            </div>
            
            {/* Daily Summaries Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Card 1 */}
              <div className="bg-white/60 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_0_rgba(103,75,181,0.05)] rounded-[2rem] p-5 flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <span className="font-label-md text-[14px] font-semibold text-on-surface-variant">Minggu, 24 Mei</span>
                  <span className="px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full font-label-sm text-[12px] font-semibold shadow-sm">#Tenang</span>
                </div>
                <p className="font-body-md text-[16px] text-on-surface italic flex-grow">"Merasa lebih rileks setelah menghabiskan waktu di luar ruangan."</p>
                <button className="text-primary font-label-md text-[14px] font-semibold text-left hover:underline">Baca Selengkapnya</button>
              </div>
              
              {/* Card 2 */}
              <div className="bg-white/60 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_0_rgba(103,75,181,0.05)] rounded-[2rem] p-5 flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <span className="font-label-md text-[14px] font-semibold text-on-surface-variant">Sabtu, 23 Mei</span>
                  <span className="px-3 py-1 bg-error-container/50 text-on-error-container rounded-full font-label-sm text-[12px] font-semibold">#Cemas</span>
                </div>
                <p className="font-body-md text-[16px] text-on-surface italic flex-grow">"Banyak tekanan pekerjaan hari ini, agak sulit untuk fokus."</p>
                <button className="text-primary font-label-md text-[14px] font-semibold text-left hover:underline">Baca Selengkapnya</button>
              </div>
              
              {/* Card 3 */}
              <div className="bg-white/60 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_0_rgba(103,75,181,0.05)] rounded-[2rem] p-5 flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <span className="font-label-md text-[14px] font-semibold text-on-surface-variant">Jumat, 22 Mei</span>
                  <span className="px-3 py-1 bg-primary-fixed text-on-primary-fixed-variant rounded-full font-label-sm text-[12px] font-semibold shadow-sm">#Bersyukur</span>
                </div>
                <p className="font-body-md text-[16px] text-on-surface italic flex-grow">"Menyelesaikan project besar dengan lancar. Senang sekali."</p>
                <button className="text-primary font-label-md text-[14px] font-semibold text-left hover:underline">Baca Selengkapnya</button>
              </div>
            </div>
          </section>

          {/* Key Achievements (col-span-12) */}
          <section className="col-span-1 md:col-span-12 bg-white/60 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_0_rgba(103,75,181,0.05)] rounded-[2rem] p-6 md:p-8">
            <h2 className="font-headline-md text-[24px] font-semibold text-on-surface mb-6">Pencapaian Konsistensi</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {/* Badge 1 */}
              <div className="bg-surface-container-lowest rounded-2xl p-4 flex flex-col items-center text-center shadow-sm border border-surface-variant/50 hover:shadow-md transition-shadow">
                <div className="w-16 h-16 rounded-full bg-tertiary-fixed flex items-center justify-center mb-3">
                  <span className="material-symbols-outlined text-[32px] text-on-tertiary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>local_florist</span>
                </div>
                <h4 className="font-label-md text-[14px] font-semibold text-on-surface mb-1">Pencari Ketenangan</h4>
                <p className="font-label-sm text-[12px] font-semibold text-on-surface-variant">7 hari berturut-turut merasa damai</p>
              </div>
              
              {/* Badge 2 */}
              <div className="bg-surface-container-lowest rounded-2xl p-4 flex flex-col items-center text-center shadow-sm border border-surface-variant/50 hover:shadow-md transition-shadow">
                <div className="w-16 h-16 rounded-full bg-secondary-fixed flex items-center justify-center mb-3">
                  <span className="material-symbols-outlined text-[32px] text-on-secondary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
                </div>
                <h4 className="font-label-md text-[14px] font-semibold text-on-surface mb-1">Ahli Refleksi</h4>
                <p className="font-label-sm text-[12px] font-semibold text-on-surface-variant">Menulis 50 jurnal mendalam</p>
              </div>
              
              {/* Badge 3 (Locked) */}
              <div className="bg-surface-container-low rounded-2xl p-4 flex flex-col items-center text-center border border-surface-variant/30 opacity-70 grayscale-[50%]">
                <div className="w-16 h-16 rounded-full bg-surface-variant flex items-center justify-center mb-3">
                  <span className="material-symbols-outlined text-[32px] text-outline">lock</span>
                </div>
                <h4 className="font-label-md text-[14px] font-semibold text-on-surface mb-1">Master Zen</h4>
                <p className="font-label-sm text-[12px] font-semibold text-outline">Menyelesaikan 30 sesi pernapasan</p>
              </div>
              
              {/* Badge 4 (Locked) */}
              <div className="bg-surface-container-low rounded-2xl p-4 flex flex-col items-center text-center border border-surface-variant/30 opacity-70 grayscale-[50%]">
                <div className="w-16 h-16 rounded-full bg-surface-variant flex items-center justify-center mb-3">
                  <span className="material-symbols-outlined text-[32px] text-outline">lock</span>
                </div>
                <h4 className="font-label-md text-[14px] font-semibold text-on-surface mb-1">Cahaya Pagi</h4>
                <p className="font-label-sm text-[12px] font-semibold text-outline">Jurnal pagi selama 30 hari</p>
              </div>
            </div>
          </section>
        </div>

        {/* Call to Action */}
        <div className="mt-8 flex justify-center">
          <Link href="/journal-user" className="bg-primary hover:bg-on-primary-fixed-variant text-on-primary font-label-md text-[14px] font-semibold py-4 px-8 rounded-full shadow-[0_8px_16px_rgba(103,75,181,0.25)] hover:shadow-[0_12px_24px_rgba(103,75,181,0.35)] transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2">
            <span className="material-symbols-outlined">edit</span>
            Mulai Jurnal Hari Ini
          </Link>
        </div>
      </main>
    </div>
  );
}
