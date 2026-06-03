"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();
  
  const [isMeetModalOpen, setIsMeetModalOpen] = useState(false);
  const [isRescheduleModalOpen, setIsRescheduleModalOpen] = useState(false);
  const [isSummaryModalOpen, setIsSummaryModalOpen] = useState(false);
  
  const [isCopying, setIsCopying] = useState(false);
  const [isRescheduling, setIsRescheduling] = useState(false);
  const [customTarget, setCustomTarget] = useState("");
  const [targets, setTargets] = useState([
    { text: "Minum air 1 gelas", done: false },
    { text: "Napas dalam 1 menit", done: false },
    { text: "Cuci muka pakai air dingin", done: false },
    { text: "Tulis 1 hal yang disyukuri", done: false },
  ]);

  const copyLink = () => {
    navigator.clipboard.writeText("meet.google.com/abc-defg-hij").then(() => {
      setIsCopying(true);
      setTimeout(() => setIsCopying(false), 2000);
    });
  };

  const confirmReschedule = () => {
    setIsRescheduling(true);
    setTimeout(() => {
      setIsRescheduleModalOpen(false);
      setIsRescheduling(false);
    }, 1500);
  };

  const addCustomTarget = () => {
    if (customTarget.trim()) {
      setTargets([...targets, { text: customTarget.trim(), done: false }]);
      setCustomTarget("");
    }
  };

  const toggleTarget = (index: number) => {
    const newTargets = [...targets];
    newTargets[index].done = !newTargets[index].done;
    setTargets(newTargets);
  };

  return (
    <div className="pb-24 md:pb-8 bg-background text-on-background font-sans min-h-screen">
      <main className="max-w-[1400px] mx-auto px-container-margin md:px-gutter pt-8">
        {/* 0. Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="text-[40px] font-bold text-primary dark:text-primary-fixed">
            Melek Mental
          </div>
          <div className="flex items-center gap-4 bg-white/60 backdrop-blur-[16px] border border-white/80 shadow-[0_8px_32px_rgba(103,75,181,0.05)] px-4 py-2 rounded-full">
            <Link href="/notifications" className="text-on-surface-variant hover:text-primary transition-colors">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>notifications</span>
            </Link>
            <Link href="/settings" className="text-on-surface-variant hover:text-primary transition-colors hidden md:block">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>settings</span>
            </Link>
            <Link href="/profile">
              <img alt="User profile avatar" className="w-10 h-10 rounded-full object-cover border-2 border-primary-container cursor-pointer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLCFstLP_hod8KTcAq5OERfOFwMdcSVbEnQgo-czOFBTDakua8gUO7u5rQhCIXEpQq4hjcdV1Cojjl9JRUbUFalgcAPzLXuzO49wY7K-s1wdN1gkv9JsCfseIJT69IGNHpb6fGqZNb8eRvJA5YVixr6Ll9NUgufI8wkPrMJsERJQ9FzWmc6_Lzz-C9ixnWorRgH8iW6uN6pXofyl2uqlr-wP6rcy-bQ48RJ7P6UePAucSwmDygMUzcZK6GDtnKLJFfM1ALoy1aAam-" />
            </Link>
          </div>
        </div>
        
        <div className="grid grid-cols-12 gap-6">
          {/* 1. Header & Mood Check */}
          <div className="col-span-12 lg:col-span-8 bg-white/40 backdrop-blur-[16px] border border-white/80 shadow-[0_8px_32px_rgba(103,75,181,0.05)] rounded-[3rem] p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h1 className="text-[28px] md:text-[32px] font-bold text-on-surface mb-2">Selamat sore!</h1>
              <p className="font-body-lg text-[18px] text-on-surface-variant">Yuk, ambil napas pelan-pelan. Gimana perasaanmu hari ini?</p>
              <div className="mt-4 pt-4 border-t border-primary/10">
                <p className="italic font-body-md text-[16px] text-on-surface-variant/80 max-w-md leading-relaxed">
                  "Langkah kecilmu hari ini adalah awal dari perubahan besar esok nanti. Teruslah berproses, Melek Mental ada bersamamu."
                </p>
              </div>
            </div>
            <div className="flex gap-4 bg-surface-container/50 p-4 rounded-full shadow-sm backdrop-blur-sm">
              <button aria-label="Sangat Sedih" className="emoji-btn text-4xl hover:scale-110 hover:-translate-y-1 active:scale-95 transition-transform">😭</button>
              <button aria-label="Sedih" className="emoji-btn text-4xl hover:scale-110 hover:-translate-y-1 active:scale-95 transition-transform">😔</button>
              <button aria-label="Biasa Saja" className="emoji-btn text-4xl hover:scale-110 hover:-translate-y-1 active:scale-95 transition-transform">😐</button>
              <button aria-label="Senang" className="emoji-btn text-4xl hover:scale-110 hover:-translate-y-1 active:scale-95 transition-transform">🙂</button>
              <button aria-label="Sangat Senang" className="emoji-btn text-4xl hover:scale-110 hover:-translate-y-1 active:scale-95 transition-transform">🤩</button>
            </div>
          </div>
          
          {/* 1.5 Journaling Widget */}
          <div className="col-span-12 lg:col-span-4 bg-gradient-to-br from-[#ffdcbe]/30 to-[#e8ddff]/20 backdrop-blur-[16px] border border-white/50 shadow-[0_8px_32px_rgba(103,75,181,0.05)] rounded-[3rem] p-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>edit_document</span>
              <h3 className="font-headline-md text-[24px] font-semibold text-on-surface">Jurnal AI</h3>
            </div>
            <p className="font-body-md text-[16px] text-on-surface-variant mb-4">Tuangkan pikiranmu hari ini. AI kami siap mendengarkan tanpa menghakimi.</p>
            <div className="flex gap-2">
              <Link href="/journal" className="flex-1 py-4 rounded-full bg-surface/80 hover:bg-surface text-primary font-label-md text-[14px] font-semibold transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-sm">add</span> Mulai Menulis
              </Link>
              <Link href="/perjalanan-mental" className="bg-surface-variant hover:bg-surface-container-high text-on-surface-variant font-label-md text-[14px] font-semibold py-3 px-6 rounded-full transition-all active:scale-95 flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">insights</span> Lihat Analisis
              </Link>
            </div>
          </div>
          
          {/* 2. Counseling Hub */}
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
            <div className="bg-gradient-to-br from-[#a78bfa]/40 to-[#d2ebb6]/40 backdrop-blur-[16px] border border-white/80 shadow-[0_8px_32px_rgba(103,75,181,0.05)] rounded-[3rem] p-6">
              <div className="flex items-start justify-between mb-6">
                <div className="flex gap-4 items-center">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-surface shadow-sm">
                    <img alt="Kak Nabilah, S.Psi., Psikolog" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuByK3MCdrdFOHkA8ci5Cwj8rJuH4CT7cNEHgZpF0frd5fJRPIv700WPKlb7HsoI-8LcceKpSj-9RllYpNJuKL9WkB_cxq2l9P4Ku7u0bKz2-4VrXejRVLF1gbvzCl3beAdxHM1cB3HecY4y1iF6DA_q4W97MjxSAg9YppCML2-YQ0pn3Z7HkVPOItn7uPCq8NotkdDfHt7MU5azQLMNAWHQR7I0b8jK94ZDJMwLvvff5cYdM1QAqQaaxdFRch3L5vk0GTSC9Nt-vrXV" />
                  </div>
                  <div>
                    <h3 className="font-headline-md text-[24px] font-semibold text-on-surface">Kak Nabilah, S.Psi., Psikolog</h3>
                    <p className="font-body-md text-[16px] text-primary flex items-center gap-1 mt-1">
                      <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>event</span>
                      Hari ini, 16:00 WIB
                    </p>
                  </div>
                </div>
                <span className="bg-primary/90 text-on-primary px-4 py-1.5 rounded-full font-label-sm text-[12px] font-semibold shadow-sm backdrop-blur-md">Upcoming</span>
              </div>
              <div className="flex flex-wrap gap-4 mt-4">
                <button onClick={() => setIsRescheduleModalOpen(true)} className="flex-1 md:flex-none px-6 py-3 rounded-full border-2 border-primary/50 text-primary font-label-md text-[14px] font-semibold hover:bg-primary/10 transition-colors text-center bg-white/30 backdrop-blur-sm">Reschedule</button>
                <button onClick={() => setIsMeetModalOpen(true)} className="flex-1 md:flex-none px-6 py-3 rounded-full bg-primary text-on-primary font-label-md text-[14px] font-semibold hover:bg-on-primary-fixed-variant transition-colors shadow-md text-center inline-block">Masuk</button>
              </div>
            </div>
            
            <div className="bg-white/40 backdrop-blur-[16px] border border-white/80 shadow-[0_8px_32px_rgba(103,75,181,0.05)] rounded-[3rem] p-6">
              <h3 className="font-headline-md text-[24px] font-semibold text-on-surface mb-4">Riwayat Sesi</h3>
              <div className="space-y-4">
                <div onClick={() => setIsSummaryModalOpen(true)} className="flex justify-between items-center p-4 bg-white/50 backdrop-blur-md rounded-2xl hover:bg-white/80 transition-colors cursor-pointer border border-white/60 shadow-sm">
                  <div>
                    <p className="font-label-md text-[14px] font-semibold text-on-surface">Sesi 24 Mei - Stress Kerja</p>
                    <p className="font-body-md text-[16px] text-on-surface-variant text-sm mt-1">Selesai • 45 menit</p>
                  </div>
                  <button className="text-primary font-label-md text-[14px] font-semibold flex items-center gap-1 hover:underline">
                    Lihat Hasil <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>
                <div onClick={() => setIsSummaryModalOpen(true)} className="flex justify-between items-center p-4 bg-white/50 backdrop-blur-md rounded-2xl hover:bg-white/80 transition-colors cursor-pointer border border-white/60 shadow-sm">
                  <div>
                    <p className="font-label-md text-[14px] font-semibold text-on-surface">Sesi 10 Mei - Manajemen Emosi</p>
                    <p className="font-body-md text-[16px] text-on-surface-variant text-sm mt-1">Selesai • 60 menit</p>
                  </div>
                  <button className="text-primary font-label-md text-[14px] font-semibold flex items-center gap-1 hover:underline">
                    Lihat Hasil <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          {/* 3. Adaptive To-Do List */}
          <div className="col-span-12 lg:col-span-4 bg-[#d2ebb6]/30 backdrop-blur-[16px] border border-[#50653b]/20 shadow-[0_8px_32px_rgba(103,75,181,0.05)] rounded-[3rem] p-8">
            <h3 className="font-headline-md text-[24px] font-semibold text-on-surface mb-2">Target Kecil Hari Ini</h3>
            <p className="font-body-md text-[16px] text-on-surface-variant mb-6">Mulai dari yang ringan-ringan dulu ya.</p>
            <div className="space-y-3">
              {targets.map((target, index) => (
                <label key={index} className="flex items-center gap-3 p-4 bg-white/60 backdrop-blur-sm rounded-2xl cursor-pointer hover:shadow-md transition-shadow border border-white/50 group">
                  <input 
                    className="w-5 h-5 rounded text-primary focus:ring-primary border-outline-variant cursor-pointer" 
                    type="checkbox"
                    checked={target.done}
                    onChange={() => toggleTarget(index)}
                  />
                  <span className={`font-body-md text-[16px] text-on-surface transition-colors ${target.done ? 'line-through opacity-60' : 'group-hover:text-primary'}`}>
                    {target.text}
                  </span>
                </label>
              ))}
              <div className="flex items-center gap-2 mt-2 group">
                <div className="relative flex-1">
                  <input 
                    type="text" 
                    placeholder="Tambah targetmu sendiri..." 
                    className="w-full py-4 pl-4 pr-4 bg-white/40 backdrop-blur-sm border border-white/50 rounded-2xl font-body-md text-[16px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white/60 transition-all placeholder:text-on-surface-variant/50"
                    value={customTarget}
                    onChange={(e) => setCustomTarget(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addCustomTarget()}
                  />
                </div>
                <button 
                  className="flex items-center justify-center w-14 h-14 bg-primary text-on-primary rounded-2xl shadow-sm hover:shadow-md hover:bg-on-primary-fixed-variant transition-all active:scale-95 shrink-0"
                  onClick={addCustomTarget}
                >
                  <span className="material-symbols-outlined">add</span>
                </button>
              </div>
            </div>
          </div>
          
          {/* 4. Emotion Tracking & Analytics */}
          <div className="col-span-12 lg:col-span-6 bg-white/40 backdrop-blur-[16px] border border-white/80 shadow-[0_8px_32px_rgba(103,75,181,0.05)] rounded-[3rem] p-8">
            <h3 className="font-headline-md text-[24px] font-semibold text-on-surface mb-4">Cocok Untuk Kondisimu Hari Ini 🍵</h3>
            <p className="font-body-md text-[16px] text-on-surface-variant mt-2 mb-6">Kami merangkum asupan yang paling kamu butuhkan berdasarkan moodmu sore ini.</p>
            <div className="h-48 w-full bg-[#f5f4ed]/50 backdrop-blur-sm rounded-2xl border border-white/60 flex items-end p-4 gap-2 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-50"></div>
              <div className="flex-1 flex items-end justify-center h-full relative z-10"><div className="w-full bg-primary/40 rounded-t-sm" style={{ height: "40%" }}></div></div>
              <div className="flex-1 flex items-end justify-center h-full relative z-10"><div className="w-full bg-primary/50 rounded-t-sm" style={{ height: "60%" }}></div></div>
              <div className="flex-1 flex items-end justify-center h-full relative z-10"><div className="w-full bg-primary/30 rounded-t-sm" style={{ height: "30%" }}></div></div>
              <div className="flex-1 flex items-end justify-center h-full relative z-10"><div className="w-full bg-primary/70 rounded-t-sm" style={{ height: "80%" }}></div></div>
              <div className="flex-1 flex items-end justify-center h-full relative z-10"><div className="w-full bg-primary/40 rounded-t-sm" style={{ height: "50%" }}></div></div>
              <div className="flex-1 flex items-end justify-center h-full relative z-10"><div className="w-full bg-primary/80 rounded-t-sm" style={{ height: "90%" }}></div></div>
              <div className="flex-1 flex items-end justify-center h-full relative z-10"><div className="w-full bg-primary rounded-t-sm shadow-[0_0_15px_rgba(103,75,181,0.5)]" style={{ height: "100%" }}></div></div>
            </div>
            <div className="mt-6 p-4 bg-[#ce9051]/30 backdrop-blur-md rounded-2xl flex gap-3 items-start border border-tertiary/10">
              <span className="material-symbols-outlined text-tertiary mt-1" style={{ fontVariationSettings: "'FILL' 1" }}>tips_and_updates</span>
              <p className="font-body-md text-[16px] text-on-surface">Kamu cenderung merasa cemas di sore hari, yuk coba jeda sejenak dan dengarkan playlist relaksasi.</p>
            </div>
          </div>
          
          {/* 5. Interactive Full Calendar */}
          <div className="col-span-12 lg:col-span-6 bg-white/40 backdrop-blur-[16px] border border-white/80 shadow-[0_8px_32px_rgba(103,75,181,0.05)] rounded-[3rem] p-8">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-headline-md text-[24px] font-semibold text-on-surface">Kalender Perjalananmu</h3>
                <p className="font-body-md text-[16px] text-on-surface-variant mt-2 mb-6">Lacak progres kesehatan mentalmu melalui riwayat jurnal dan jadwal konseling.</p>
              </div>
              <div className="flex gap-2 bg-white/50 rounded-full px-2 py-1 shadow-sm border border-white/60 mb-8 items-center">
                <button className="p-1 rounded-full hover:bg-surface-container transition-colors"><span className="material-symbols-outlined">chevron_left</span></button>
                <span className="font-label-md text-[14px] font-semibold py-1 px-2 whitespace-nowrap">Juni 2024</span>
                <button className="p-1 rounded-full hover:bg-surface-container transition-colors"><span className="material-symbols-outlined">chevron_right</span></button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-2 text-center font-label-sm text-[12px] font-semibold text-on-surface-variant mb-4">
              <div>S</div><div>S</div><div>R</div><div>K</div><div>J</div><div>S</div><div>M</div>
            </div>
            <div className="grid grid-cols-7 gap-2 text-center font-body-md text-[16px] mb-6">
              <div className="p-2 text-outline-variant">26</div><div className="p-2 text-outline-variant">27</div><div className="p-2 text-outline-variant">28</div><div className="p-2 text-outline-variant">29</div><div className="p-2 text-outline-variant">30</div><div className="p-2 text-outline-variant">31</div><div className="p-2 hover:bg-white/60 rounded-full cursor-pointer transition-colors">1</div>
              
              <div className="p-2 hover:bg-white/60 rounded-full cursor-pointer transition-colors">2</div><div className="p-2 hover:bg-white/60 rounded-full cursor-pointer transition-colors">3</div><div className="p-2 hover:bg-white/60 rounded-full cursor-pointer transition-colors">4</div>
              <div className="p-2 hover:bg-white/60 rounded-full cursor-pointer transition-colors relative flex flex-col items-center justify-center">
                5<span className="absolute bottom-1 w-1.5 h-1.5 bg-primary rounded-full"></span>
              </div>
              <div className="p-2 hover:bg-white/60 rounded-full cursor-pointer transition-colors">6</div><div className="p-2 hover:bg-white/60 rounded-full cursor-pointer transition-colors">7</div><div className="p-2 hover:bg-white/60 rounded-full cursor-pointer transition-colors">8</div>
              
              <div className="p-2 hover:bg-white/60 rounded-full cursor-pointer transition-colors">9</div>
              <div className="p-2 hover:bg-white/60 rounded-full cursor-pointer transition-colors relative flex flex-col items-center justify-center">
                10<span className="absolute bottom-1 w-1.5 h-1.5 bg-primary rounded-full"></span>
              </div>
              <div className="p-2 hover:bg-white/60 rounded-full cursor-pointer transition-colors">11</div>
              <div className="p-2 bg-primary text-on-primary rounded-full cursor-pointer font-bold shadow-lg shadow-primary/30 relative flex items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-25"></span>
                12
              </div>
              <div className="p-2 hover:bg-white/60 rounded-full cursor-pointer transition-colors">13</div>
              <div className="p-2 hover:bg-white/60 rounded-full cursor-pointer transition-colors relative flex flex-col items-center justify-center">
                14<span className="material-symbols-outlined absolute bottom-0.5 text-[10px] text-secondary font-bold">check_circle</span>
              </div>
              <div className="p-2 hover:bg-white/60 rounded-full cursor-pointer transition-colors">15</div>
              <div className="p-2 hover:bg-white/60 rounded-full cursor-pointer transition-colors">16</div><div className="p-2 hover:bg-white/60 rounded-full cursor-pointer transition-colors">17</div>
              <div className="p-2 border-2 border-dashed border-primary/40 rounded-full cursor-pointer transition-colors">18</div>
              <div className="p-2 hover:bg-white/60 rounded-full cursor-pointer transition-colors">19</div><div className="p-2 hover:bg-white/60 rounded-full cursor-pointer transition-colors">20</div><div className="p-2 hover:bg-white/60 rounded-full cursor-pointer transition-colors">21</div><div className="p-2 hover:bg-white/60 rounded-full cursor-pointer transition-colors">22</div>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-primary/10">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-primary rounded-full"></span>
                <span className="font-label-sm text-[12px] font-semibold text-on-surface-variant">Jurnal</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm text-secondary">check_circle</span>
                <span className="font-label-sm text-[12px] font-semibold text-on-surface-variant">Konseling</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-5 h-5 border-2 border-dashed border-primary/40 rounded-full"></span>
                <span className="font-label-sm text-[12px] font-semibold text-on-surface-variant">Jadwal Mendatang</span>
              </div>
            </div>
          </div>
          
          {/* 6. Articles / Asupan Waras */}
          <div className="col-span-12 bg-white/40 backdrop-blur-[16px] border border-white/80 shadow-[0_8px_32px_rgba(103,75,181,0.05)] rounded-[3rem] p-8">
            <div className="flex justify-between items-center flex-wrap gap-4 mb-6">
              <div>
                <h3 className="font-headline-md text-[24px] font-semibold text-on-surface">Asupan Waras 🍵</h3>
                <p className="font-body-md text-[16px] text-on-surface-variant mt-2">Kami merangkum asupan yang paling kamu butuhkan berdasarkan moodmu sore ini.</p>
              </div>
              <Link href="/asupan-waras" className="text-primary font-label-md text-[14px] font-semibold hover:underline">Lihat Semua</Link>
            </div>
            <div className="flex overflow-x-auto gap-6 pb-4 hide-scrollbar">
              <Link href="/asupan-waras" className="min-w-[280px] bg-white/60 backdrop-blur-md rounded-2xl p-4 border border-white/50 shadow-sm cursor-pointer hover:shadow-md transition-shadow">
                <div className="h-32 bg-[#a78bfa]/30 rounded-xl mb-4 flex items-center justify-center">
                  <span className="material-symbols-outlined text-4xl text-primary/50">spa</span>
                </div>
                <span className="text-xs font-bold text-primary mb-2 block">#MINDFULNESS</span>
                <h4 className="font-label-md text-[14px] font-semibold text-on-surface mb-2">Cara Sederhana Mengatasi Panic Attack</h4>
                <p className="font-body-md text-[16px] text-on-surface-variant text-sm">Teknik grounding 5-4-3-2-1 yang bisa kamu coba.</p>
              </Link>
              <Link href="/asupan-waras" className="min-w-[280px] bg-white/60 backdrop-blur-md rounded-2xl p-4 border border-white/50 shadow-sm cursor-pointer hover:shadow-md transition-shadow">
                <div className="h-32 bg-[#d2ebb6]/30 rounded-xl mb-4 flex items-center justify-center">
                  <span className="material-symbols-outlined text-4xl text-secondary/50">bedtime</span>
                </div>
                <span className="text-xs font-bold text-secondary mb-2 block">#SLEEP HYGIENE</span>
                <h4 className="font-label-md text-[14px] font-semibold text-on-surface mb-2">Membangun Rutinitas Tidur Sehat</h4>
                <p className="font-body-md text-[16px] text-on-surface-variant text-sm">Tips agar tidur lebih nyenyak dan berkualitas.</p>
              </Link>
              <Link href="/asupan-waras" className="min-w-[280px] bg-white/60 backdrop-blur-md rounded-2xl p-4 border border-white/50 shadow-sm cursor-pointer hover:shadow-md transition-shadow">
                <div className="h-32 bg-[#ce9051]/30 rounded-xl mb-4 flex items-center justify-center">
                  <span className="material-symbols-outlined text-4xl text-tertiary/50">groups</span>
                </div>
                <span className="text-xs font-bold text-tertiary mb-2 block">#RELATIONSHIP</span>
                <h4 className="font-label-md text-[14px] font-semibold text-on-surface mb-2">Menetapkan Boundaries yang Sehat</h4>
                <p className="font-body-md text-[16px] text-on-surface-variant text-sm">Belajar berkata 'tidak' tanpa merasa bersalah.</p>
              </Link>
            </div>
          </div>
          
          {/* 7. Community / Portal Waras */}
          <div className="col-span-12 bg-gradient-to-r from-[#e4e2dc]/40 to-[#f0eee7]/40 backdrop-blur-[16px] border border-white/80 shadow-[0_8px_32px_rgba(103,75,181,0.05)] rounded-[3rem] p-8">
            <div className="flex flex-col gap-8">
              {/* Header with User Profile Summary */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-3xl">person</span>
                  </div>
                  <div>
                    <h3 className="font-headline-md text-[24px] font-semibold text-on-surface">Persona Anonim: Sobat Tenang</h3>
                    <div className="flex items-center gap-4 mt-1">
                      <p className="text-sm text-on-surface-variant flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                        128 Pelukan Diterima
                      </p>
                      <p className="text-sm text-on-surface-variant flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>edit_square</span>
                        12 Cerita Bagikan
                      </p>
                    </div>
                  </div>
                </div>
                <button className="bg-primary text-on-primary px-6 py-3 rounded-full font-label-md text-[14px] font-semibold shadow-md hover:shadow-lg hover:bg-on-primary-fixed-variant transition-all flex items-center gap-2">
                  <span className="material-symbols-outlined">edit</span> Bagikan Cerita
                </button>
              </div>

              <div className="grid grid-cols-12 gap-8">
                {/* Left Column: Main Feed & Replies */}
                <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
                  {/* Replies for You Section */}
                  <div className="bg-white/40 rounded-[2rem] p-6 border border-white/60">
                    <h4 className="font-label-md text-[14px] font-semibold text-on-surface mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">mail</span>
                      Balasan Untukmu
                    </h4>
                    <div className="space-y-3">
                      <div className="bg-white/60 p-4 rounded-xl flex gap-3 items-start border border-white/40 hover:bg-white/80 transition-colors cursor-pointer">
                        <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold text-xs shrink-0">K</div>
                        <div>
                          <p className="text-sm text-on-surface-variant"><span className="font-bold text-on-surface">Kak Nabilah</span> membalas ceritamu:</p>
                          <p className="text-sm text-on-surface italic mt-1">"Kamu sudah melakukan yang terbaik hari ini. Istirahatlah..."</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Existing Post Feed */}
                  <div className="space-y-4">
                    <h4 className="font-label-md text-[14px] font-semibold text-on-surface mb-2 px-2">Cerita Terbaru</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white/70 backdrop-blur-md p-5 rounded-2xl border border-white/60 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm shrink-0">A</div>
                          <div>
                            <p className="font-label-md text-[14px] font-semibold text-on-surface">Anonim</p>
                            <p className="text-xs text-on-surface-variant">2 jam yang lalu</p>
                          </div>
                        </div>
                        <p className="font-body-md text-[16px] text-on-surface mb-4">Hari ini rasanya berat banget, tapi aku berhasil memaksakan diri buat mandi dan makan. Small wins count, right?</p>
                        <div className="flex gap-4 text-on-surface-variant text-sm">
                          <button className="flex items-center gap-1 hover:text-primary transition-colors"><span className="material-symbols-outlined text-[18px]">favorite</span> 24</button>
                          <button className="flex items-center gap-1 hover:text-primary transition-colors"><span className="material-symbols-outlined text-[18px]">chat_bubble</span> 5</button>
                        </div>
                      </div>
                      <div className="bg-white/70 backdrop-blur-md p-5 rounded-2xl border border-white/60 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold text-sm shrink-0">S</div>
                          <div>
                            <p className="font-label-md text-[14px] font-semibold text-on-surface">Sobat Waras</p>
                            <p className="text-xs text-on-surface-variant">5 jam yang lalu</p>
                          </div>
                        </div>
                        <p className="font-body-md text-[16px] text-on-surface mb-4">Ada yang punya rekomendasi playlist spotify untuk fokus kerja ngga? Akhir-akhir ini gampang ke-distract.</p>
                        <div className="flex gap-4 text-on-surface-variant text-sm">
                          <button className="flex items-center gap-1 hover:text-primary transition-colors"><span className="material-symbols-outlined text-[18px]">favorite</span> 12</button>
                          <button className="flex items-center gap-1 hover:text-primary transition-colors"><span className="material-symbols-outlined text-[18px]">chat_bubble</span> 8</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Trending Topics */}
                <div className="col-span-12 lg:col-span-4">
                  <div className="bg-white/40 rounded-[2rem] p-6 border border-white/60 h-full">
                    <h4 className="font-label-md text-[14px] font-semibold text-on-surface mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                      Trending Topik
                    </h4>
                    <div className="space-y-4">
                      <Link href="#" className="block p-3 rounded-xl hover:bg-white/40 transition-colors group">
                        <p className="font-bold text-primary">#QuarterLifeCrisis</p>
                        <p className="text-xs text-on-surface-variant mt-1 group-hover:text-on-surface">1.2k diskusi minggu ini</p>
                      </Link>
                      <Link href="#" className="block p-3 rounded-xl hover:bg-white/40 transition-colors group">
                        <p className="font-bold text-primary">#Burnout</p>
                        <p className="text-xs text-on-surface-variant mt-1 group-hover:text-on-surface">850 diskusi minggu ini</p>
                      </Link>
                      <Link href="#" className="block p-3 rounded-xl hover:bg-white/40 transition-colors group">
                        <p className="font-bold text-primary">#SelfLove</p>
                        <p className="text-xs text-on-surface-variant mt-1 group-hover:text-on-surface">2.1k diskusi minggu ini</p>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="mt-16 border-t border-outline-variant/30 pt-8 pb-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col items-center md:items-start gap-2">
              <div className="font-headline-md text-[24px] font-semibold font-bold text-primary dark:text-primary-fixed">Melek Mental</div>
              <p className="font-body-md text-[16px] text-on-surface-variant/70 text-center md:text-left">© 2024 Melek Mental. Digital Sanctuary for Your Mind.</p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              <Link href="#" className="font-label-md text-[14px] font-semibold text-on-surface-variant hover:text-primary transition-colors">Tentang Kami</Link>
              <Link href="#" className="font-label-md text-[14px] font-semibold text-on-surface-variant hover:text-primary transition-colors">Kebijakan Privasi</Link>
              <Link href="#" className="font-label-md text-[14px] font-semibold text-on-surface-variant hover:text-primary transition-colors">Syarat & Ketentuan</Link>
              <Link href="#" className="font-label-md text-[14px] font-semibold text-on-surface-variant hover:text-primary transition-colors">Bantuan</Link>
            </div>

            <div className="flex gap-4 items-center">
              <Link href="/notifications" className="text-on-surface-variant hover:bg-primary-container/20 p-2 rounded-full transition-colors active:scale-95">
                <span className="material-symbols-outlined">notifications</span>
              </Link>
              <Link href="/settings" className="text-on-surface-variant hover:bg-primary-container/20 p-2 rounded-full transition-colors active:scale-95 hidden md:block">
                <span className="material-symbols-outlined">settings</span>
              </Link>
            </div>
          </div>
        </footer>
      </main>

      {/* BottomNavBar */}
      <nav className="md:hidden flex justify-around items-center px-4 pb-6 pt-2 w-full fixed bottom-0 z-50 rounded-t-3xl bg-surface/80 dark:bg-surface-dim/90 backdrop-blur-xl shadow-xl border-t border-white/20 duration-200 ease-out">
        <Link className="flex flex-col items-center justify-center bg-primary-container/80 dark:bg-primary-fixed-variant text-on-primary-container dark:text-primary-fixed rounded-2xl px-4 py-2 active:scale-95 transition-transform" href="/dashboard">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
          <span className="font-label-sm text-[12px] font-semibold mt-1">Dashboard</span>
        </Link>
        <Link className="flex flex-col items-center justify-center text-on-surface-variant dark:text-outline p-2 active:scale-95 transition-transform" href="/journal">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>edit_document</span>
          <span className="font-label-sm text-[12px] font-semibold mt-1">Jurnal</span>
        </Link>
        <Link className="flex flex-col items-center justify-center text-on-surface-variant dark:text-outline p-2 active:scale-95 transition-transform" href="#">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>forum</span>
          <span className="font-label-sm text-[12px] font-semibold mt-1">Portal</span>
        </Link>
        <Link className="flex flex-col items-center justify-center text-on-surface-variant px-4 py-1.5 hover:opacity-80 transition-opacity" href="/profile">
          <span className="material-symbols-outlined">person</span>
          <span className="font-label-sm text-[12px] font-semibold mt-1">Profile</span>
        </Link>
      </nav>

      {/* Join Session Modal Overlay */}
      {isMeetModalOpen && (
        <div className="fixed inset-0 bg-on-background/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4 transition-all">
          <div className="relative w-full max-w-md bg-surface/90 backdrop-blur-xl rounded-[24px] shadow-[0_8px_32px_rgba(103,75,181,0.08)] border border-surface-variant/50 p-8 flex flex-col items-center text-center z-10 transition-all duration-300 transform scale-100 opacity-100">
            <button aria-label="Close modal" className="absolute top-4 right-4 p-2 text-on-surface-variant hover:text-primary hover:bg-primary-container/20 rounded-full transition-colors" onClick={() => setIsMeetModalOpen(false)}>
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 0" }}>close</span>
            </button>
            <div className="w-20 h-20 bg-primary-container/30 rounded-full flex items-center justify-center mb-6 shadow-inner relative">
              <div className="absolute inset-0 bg-primary/5 rounded-full animate-pulse"></div>
              <img alt="Google Meet Logo" className="w-10 h-10 object-contain z-10" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYo0PruOsGZyrZpIxn7NdOD2w0hjYd-Gq7m_KbFJpNtyx3AQTG30YjsmUgzyXGKc35kOeYo_vUUYJJEos8eqVc9XcpPGNifNRLS8zTupMLO9dIEIVjNfvkMqaLS9l70csyt7bJ7FAbafXIfL-sliZF5xrTVN1uoJ2WdLQanmf1FtRSvhmO4tPJOi_ZwsDJ8R4SwiO5G2kx8VW6Jp02aVFN6NrR5Yqiv3ccVDEUgfV5gRQNBb4frKYIrfiim8kiKiF84H_EnjotDive" />
            </div>
            <h2 className="font-headline-md text-[24px] font-semibold text-on-surface mb-2">Sesi Siap Dimulai!</h2>
            <p className="font-body-md text-[16px] text-on-surface-variant mb-8 max-w-[280px]">Konselormu sudah menunggu di ruang virtual. Siapkan dirimu yang ternyaman, ya.</p>
            <div className="w-full bg-surface-container rounded-2xl p-1 flex items-center shadow-sm border border-surface-variant/30 mb-6 group">
              <div className="flex-1 overflow-hidden px-4 py-3 flex items-center">
                <span className="material-symbols-outlined text-on-surface-variant mr-3 text-[20px]" style={{ fontVariationSettings: "'FILL' 0" }}>link</span>
                <span className="font-label-md text-[14px] font-semibold text-on-surface truncate w-full text-left">meet.google.com/abc-defg-hij</span>
              </div>
              <button className="bg-surface hover:bg-surface-variant text-primary font-label-md text-[14px] font-semibold px-4 py-3 rounded-[12px] flex items-center transition-colors shadow-sm ml-1 shrink-0" onClick={copyLink}>
                <span className={`material-symbols-outlined mr-2 text-[18px] ${isCopying ? 'text-secondary' : ''}`} style={{ fontVariationSettings: isCopying ? "'FILL' 1" : "'FILL' 0" }}>
                  {isCopying ? 'check' : 'content_copy'}
                </span>
                <span className={isCopying ? 'text-secondary' : ''}>{isCopying ? 'Disalin' : 'Salin'}</span>
              </button>
            </div>
            <Link className="w-full bg-primary hover:bg-on-primary-fixed-variant text-on-primary font-label-md text-[14px] font-semibold py-4 rounded-2xl flex items-center justify-center shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 transition-all transform hover:-translate-y-0.5 mb-6" href="#" target="_blank">
              Buka di Google Meet
              <span className="material-symbols-outlined ml-2 text-[20px]" style={{ fontVariationSettings: "'FILL' 0" }}>open_in_new</span>
            </Link>
            <div className="flex items-center justify-center text-on-surface-variant opacity-80 bg-surface-variant/30 px-4 py-2 rounded-full w-full">
              <span className="material-symbols-outlined text-[16px] mr-2 text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>mail</span>
              <span className="font-label-sm text-[12px] font-semibold">Link ini juga sudah kami kirimkan ke emailmu.</span>
            </div>
          </div>
        </div>
      )}

      {/* Reschedule Modal Overlay */}
      {isRescheduleModalOpen && (
        <div className="fixed inset-0 bg-on-background/40 backdrop-blur-sm z-[100] flex flex-col justify-end md:justify-center p-4 transition-all">
          <div className="relative w-full max-w-lg mx-auto bg-surface/95 backdrop-blur-xl rounded-t-[2rem] md:rounded-[2rem] shadow-2xl shadow-primary/5 flex flex-col max-h-[90vh] overflow-hidden border border-surface-variant/50">
            <div className="flex items-center justify-between px-md py-md border-b border-surface-variant/30 sticky top-0 bg-surface/90 backdrop-blur-md z-10 shrink-0">
              <div className="flex flex-col">
                <h2 className="font-headline-md text-[24px] font-semibold text-on-surface">Reschedule Session</h2>
                <p className="font-label-sm text-[12px] font-semibold text-on-surface-variant mt-1 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>person</span>
                  with Kak Nabilah
                </p>
              </div>
              <button aria-label="Close modal" className="p-2 rounded-full hover:bg-surface-variant/50 text-on-surface-variant transition-colors" type="button" onClick={() => setIsRescheduleModalOpen(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="px-md py-md overflow-y-auto custom-scrollbar flex-1 flex flex-col gap-6">
              <div className="flex flex-col gap-sm">
                <h3 className="font-label-md text-[14px] font-semibold text-on-surface">Select New Date</h3>
                <div className="bg-surface rounded-xl border border-surface-variant/50 p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <button className="p-1 rounded-full hover:bg-surface-container text-on-surface-variant transition-colors" type="button">
                      <span className="material-symbols-outlined">chevron_left</span>
                    </button>
                    <span className="font-body-md text-[16px] font-medium text-on-surface">November 2023</span>
                    <button className="p-1 rounded-full hover:bg-surface-container text-on-surface-variant transition-colors" type="button">
                      <span className="material-symbols-outlined">chevron_right</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-center mb-2">
                    <span className="font-label-sm text-[12px] font-semibold text-on-surface-variant/70">Su</span>
                    <span className="font-label-sm text-[12px] font-semibold text-on-surface-variant/70">Mo</span>
                    <span className="font-label-sm text-[12px] font-semibold text-on-surface-variant/70">Tu</span>
                    <span className="font-label-sm text-[12px] font-semibold text-on-surface-variant/70">We</span>
                    <span className="font-label-sm text-[12px] font-semibold text-on-surface-variant/70">Th</span>
                    <span className="font-label-sm text-[12px] font-semibold text-on-surface-variant/70">Fr</span>
                    <span className="font-label-sm text-[12px] font-semibold text-on-surface-variant/70">Sa</span>
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-center font-body-md text-[16px]">
                    <span className="p-2 text-outline-variant">29</span>
                    <span className="p-2 text-outline-variant">30</span>
                    <span className="p-2 text-outline-variant">31</span>
                    <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors" type="button">1</button>
                    <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors" type="button">2</button>
                    <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors" type="button">3</button>
                    <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors" type="button">4</button>
                    
                    <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors" type="button">5</button>
                    <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors" type="button">6</button>
                    <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors" type="button">7</button>
                    <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors" type="button">8</button>
                    <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors" type="button">9</button>
                    <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors" type="button">10</button>
                    <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors" type="button">11</button>
                    
                    <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors" type="button">12</button>
                    <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors" type="button">13</button>
                    <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors" type="button">14</button>
                    <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors" type="button">15</button>
                    <button className="p-2 bg-primary text-on-primary rounded-full font-bold shadow-sm" type="button">16</button>
                    <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors" type="button">17</button>
                    <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors" type="button">18</button>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-sm">
                <h3 className="font-label-md text-[14px] font-semibold text-on-surface">Available Times</h3>
                <div className="grid grid-cols-3 gap-2">
                  <button className="py-3 px-2 rounded-xl border border-surface-variant bg-surface text-on-surface font-body-md text-[16px] text-center hover:border-primary/50 hover:bg-primary-fixed/20 transition-colors" type="button">09:00</button>
                  <button className="py-3 px-2 rounded-xl border border-surface-variant bg-surface text-on-surface font-body-md text-[16px] text-center hover:border-primary/50 hover:bg-primary-fixed/20 transition-colors" type="button">10:30</button>
                  <button className="py-3 px-2 rounded-xl border-2 border-primary bg-primary-fixed text-on-primary-container font-body-md text-[16px] text-center shadow-sm font-medium transition-colors" type="button">13:00</button>
                  <button className="py-3 px-2 rounded-xl border border-surface-variant bg-surface text-on-surface font-body-md text-[16px] text-center hover:border-primary/50 hover:bg-primary-fixed/20 transition-colors" type="button">14:30</button>
                  <button className="py-3 px-2 rounded-xl border border-surface-variant bg-surface-container-high text-on-surface-variant/40 font-body-md text-[16px] text-center cursor-not-allowed" disabled type="button">16:00</button>
                </div>
              </div>
              <div className="flex flex-col gap-sm">
                <label className="font-label-md text-[14px] font-semibold text-on-surface flex justify-between items-center" htmlFor="reschedule-reason">
                  Reason for rescheduling
                  <span className="font-label-sm text-[12px] font-semibold text-on-surface-variant font-normal">(Optional)</span>
                </label>
                <textarea className="w-full rounded-xl bg-surface border border-surface-variant/80 focus:border-primary focus:ring-2 focus:ring-primary/20 p-3 font-body-md text-[16px] text-on-surface placeholder:text-on-surface-variant/50 transition-all resize-none shadow-sm outline-none" id="reschedule-reason" placeholder="I have a sudden conflict..." rows={3}></textarea>
              </div>
            </div>
            <div className="p-md border-t border-surface-variant/30 bg-surface/90 backdrop-blur-md z-10 flex flex-col sm:flex-row gap-3 shrink-0">
              <button className="flex-1 py-3 px-4 rounded-full font-label-md text-[14px] font-semibold text-on-surface-variant bg-surface-container hover:bg-surface-variant transition-colors text-center" type="button" onClick={() => setIsRescheduleModalOpen(false)}>
                Batalkan
              </button>
              <button 
                className="flex-1 py-3 px-4 rounded-full font-label-md text-[14px] font-semibold text-on-primary bg-primary hover:bg-primary/90 shadow-md shadow-primary/20 transition-all transform active:scale-[0.98] text-center flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed" 
                type="button" 
                onClick={confirmReschedule}
                disabled={isRescheduling}
              >
                {isRescheduling ? (
                  <>
                    <span className="material-symbols-outlined animate-spin">progress_activity</span>
                    Memproses...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-[18px]">calendar_month</span>
                    Konfirmasi Jadwal Baru
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Summary Modal Overlay */}
      {isSummaryModalOpen && (
        <div className="fixed inset-0 bg-on-background/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4 transition-all">
          <div className="w-full max-w-2xl bg-surface-container-lowest rounded-[32px] shadow-[0_24px_60px_-15px_rgba(103,75,181,0.15)] relative z-10 overflow-hidden flex flex-col max-h-[90vh]">
            <header className="pt-10 px-8 pb-6 relative z-20 shrink-0">
              <button aria-label="Close modal" className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface-variant transition-colors duration-200" onClick={() => setIsSummaryModalOpen(false)}>
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-high text-on-surface-variant mb-4">
                <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                <span className="font-label-sm text-[12px] font-semibold uppercase tracking-wider">Thursday, Oct 26</span>
              </div>
              <h1 className="text-[28px] md:text-[32px] font-bold text-on-surface">Session Summary</h1>
            </header>
            <div className="px-8 pb-8 flex-1 overflow-y-auto space-y-md custom-scrollbar space-y-6">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-surface-container-low border border-surface-container-high">
                <img alt="Portrait of Dr. Sarah Jenkins" className="w-16 h-16 rounded-full object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZlH632n1lM00AGoUf4ZyRGxxpsutkOnzz5nYN1zDQH-HlFJqGgJXoI7H660EFke4oYxDZAppQkYksGt2KRENfAR2ISKnWOUU3V-417dKWDbxCh5q2IZRqckDl3unuPeM90zzc62TPu9WFgnL56PdP4Jv464QZFGjD9eApHYG19-Fw3D84pBuY-VJ-BGqHadf9CTJwtfdof7ZymozIeLQ1vcmXc6H-gGo0iC9LUgF_3DEXzKUohZhsqYmzgAikTnXs-8ltDedCOQor" />
                <div>
                  <h2 className="font-headline-md text-[24px] font-semibold text-on-surface">Kak Nabilah, S.Psi.</h2>
                  <p className="font-body-md text-[16px] text-on-surface-variant">Psikolog Klinis</p>
                </div>
              </div>
              <section className="bg-primary-fixed/30 rounded-[24px] p-6 relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary-fixed-dim/50 rounded-full blur-[30px] pointer-events-none"></div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary-container/50 flex items-center justify-center text-on-primary-container">
                    <span className="material-symbols-outlined">edit_note</span>
                  </div>
                  <h3 className="font-headline-md text-[24px] font-semibold text-on-surface">Session Notes</h3>
                </div>
                <p className="font-body-md text-[16px] text-on-surface-variant leading-relaxed relative z-10">
                  We discussed your recent feelings of overwhelm related to work transitions. You've made excellent progress in identifying your triggers. Remember that setting boundaries is a practice, not a perfect destination. Continue to utilize the grounding techniques we practiced when you feel anxiety peaking in the afternoons.
                </p>
              </section>
              <section className="bg-secondary-container/20 rounded-[24px] p-6 border border-secondary-container/30">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-full bg-secondary-container/50 flex items-center justify-center text-on-secondary-container">
                    <span className="material-symbols-outlined">psychiatry</span>
                  </div>
                  <h3 className="font-headline-md text-[24px] font-semibold text-on-surface">Next Steps</h3>
                </div>
                <div className="space-y-3">
                  <label className="flex items-start gap-4 p-3 rounded-xl hover:bg-surface-container-low transition-colors cursor-pointer group">
                    <div className="relative flex items-center justify-center mt-0.5">
                      <input defaultChecked className="task-checkbox opacity-0 absolute w-full h-full cursor-pointer z-10" type="checkbox" />
                      <div className="w-6 h-6 rounded-md border-2 border-outline-variant group-hover:border-secondary transition-colors flex items-center justify-center bg-surface-container-lowest checkbox-box">
                        <svg className="w-4 h-4 text-on-secondary opacity-0 transition-opacity" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                          <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round"></path>
                        </svg>
                      </div>
                    </div>
                    <span className="font-body-md text-[16px] text-on-surface task-label">Practice 5-4-3-2-1 grounding exercise daily</span>
                  </label>
                  <label className="flex items-start gap-4 p-3 rounded-xl hover:bg-surface-container-low transition-colors cursor-pointer group">
                    <div className="relative flex items-center justify-center mt-0.5">
                      <input className="task-checkbox opacity-0 absolute w-full h-full cursor-pointer z-10" type="checkbox" />
                      <div className="w-6 h-6 rounded-md border-2 border-outline-variant group-hover:border-secondary transition-colors flex items-center justify-center bg-surface-container-lowest checkbox-box">
                        <svg className="w-4 h-4 text-on-secondary opacity-0 transition-opacity" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                          <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round"></path>
                        </svg>
                      </div>
                    </div>
                    <span className="font-body-md text-[16px] text-on-surface task-label">Complete one 'Mindful Breathing' session in the app</span>
                  </label>
                  <label className="flex items-start gap-4 p-3 rounded-xl hover:bg-surface-container-low transition-colors cursor-pointer group">
                    <div className="relative flex items-center justify-center mt-0.5">
                      <input className="task-checkbox opacity-0 absolute w-full h-full cursor-pointer z-10" type="checkbox" />
                      <div className="w-6 h-6 rounded-md border-2 border-outline-variant group-hover:border-secondary transition-colors flex items-center justify-center bg-surface-container-lowest checkbox-box">
                        <svg className="w-4 h-4 text-on-secondary opacity-0 transition-opacity" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                          <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round"></path>
                        </svg>
                      </div>
                    </div>
                    <span className="font-body-md text-[16px] text-on-surface task-label">Log moods specifically during work transitions</span>
                  </label>
                </div>
              </section>
            </div>
            <footer className="p-6 sm:p-8 bg-surface-container-lowest border-t border-surface-container-low flex flex-col sm:flex-row items-center gap-4 justify-end shrink-0">
              <button className="w-full sm:w-auto px-6 py-3 rounded-full border border-outline-variant text-on-surface-variant font-label-md text-[14px] font-semibold hover:bg-surface-container-low hover:text-on-surface transition-all flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-[18px]">download</span>
                Download Report
              </button>
              <Link href="/konseling" className="w-full sm:w-auto px-8 py-3 rounded-full bg-gradient-to-r from-primary to-[#8e6de3] text-on-primary font-label-md text-[14px] font-semibold shadow-[0_8px_16px_-4px_rgba(103,75,181,0.3)] hover:shadow-[0_12px_20px_-4px_rgba(103,75,181,0.4)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                Book Again
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
            </footer>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        body {
            background-image: radial-gradient(at 0% 0%, rgba(206, 189, 255, 0.4) 0, transparent 50%), 
                              radial-gradient(at 100% 0%, rgba(210, 235, 182, 0.4) 0, transparent 50%), 
                              radial-gradient(at 50% 100%, rgba(253, 185, 117, 0.2) 0, transparent 50%);
            background-attachment: fixed;
        }
        .hide-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
        .custom-scrollbar::-webkit-scrollbar {
            width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
            background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #e4e2dc;
            border-radius: 4px;
        }
        .emoji-btn {
            transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        .task-checkbox:checked + .checkbox-box {
            background-color: #50653b;
            border-color: #50653b;
        }
        .task-checkbox:checked + .checkbox-box svg {
            opacity: 1;
        }
        .task-label {
            transition: all 0.2s ease;
        }
        .task-checkbox:checked ~ .task-label {
            text-decoration: line-through;
            opacity: 0.6;
        }
      `}} />
    </div>
  );
}
