"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Konseling() {
  const router = useRouter();

  return (
    <div className="bg-background text-on-background min-h-screen pb-24 md:pb-0 font-body-md text-body-md selection:bg-primary-container selection:text-on-primary-container">
      {/* Top Navigation (Hidden on Mobile, Visible on Desktop) */}
      <nav className="hidden md:flex justify-between items-center h-20 px-gutter md:px-xl max-w-7xl mx-auto fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md shadow-sm">
        <Link href="/dashboard" className="font-headline-md text-headline-md text-primary tracking-tight">Melek Mental</Link>
        <div className="flex gap-md">
          <Link href="/dashboard" className="text-on-surface-variant opacity-60 scale-95 hover:opacity-100 hover:scale-100 transition-all duration-300 pb-1">Beranda</Link>
          <Link href="/journal-user" className="text-on-surface-variant opacity-60 scale-95 hover:opacity-100 hover:scale-100 transition-all duration-300 pb-1">Curhat</Link>
          <Link href="/konseling" className="text-primary font-bold border-b-2 border-primary pb-1">Konseling</Link>
          <Link href="/asupan-waras" className="text-on-surface-variant opacity-60 scale-95 hover:opacity-100 hover:scale-100 transition-all duration-300 pb-1">Asupan Waras</Link>
          <Link href="/portal-waras" className="text-on-surface-variant opacity-60 scale-95 hover:opacity-100 hover:scale-100 transition-all duration-300 pb-1">Portal Waras</Link>
        </div>
        <div className="flex items-center gap-sm p-1 pr-4 bg-white/20 backdrop-blur-md border border-white/40 rounded-full cursor-pointer hover:bg-white/30 transition-all">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLCFstLP_hod8KTcAq5OERfOFwMdcSVbEnQgo-czOFBTDakua8gUO7u5rQhCIXEpQq4hjcdV1Cojjl9JRUbUFalgcAPzLXuzO49wY7K-s1wdN1gkv9JsCfseIJT69IGNHpb6fGqZNb8eRvJA5YVixr6Ll9NUgufI8wkPrMJsERJQ9FzWmc6_Lzz-C9ixnWorRgH8iW6uN6pXofyl2uqlr-wP6rcy-bQ48RJ7P6UePAucSwmDygMUzcZK6GDtnKLJFfM1ALoy1aAam-" 
            alt="Profile Avatar" 
            className="w-8 h-8 rounded-full border-2 border-primary/20 object-cover" 
          />
          <span className="font-label-md text-label-md text-on-surface hidden sm:block">Sobat Waras</span>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-10 md:pt-32 px-gutter md:px-xl max-w-7xl mx-auto space-y-xl">
        {/* Header Section */}
        <section className="text-center space-y-md max-w-3xl mx-auto">
          <h1 className="text-headline-lg-mobile md:text-[40px] font-bold text-primary leading-tight">Temukan Teman Cerita Ahlinya</h1>
          <p className="text-[18px] text-on-surface-variant">Professional support tailored for your mental wellbeing journey in a safe, non-clinical environment.</p>
          
          {/* Search Bar */}
          <div className="relative w-full max-w-2xl mx-auto group mt-8">
            <span className="material-symbols-outlined absolute left-6 top-1/2 -translate-y-1/2 text-outline-variant group-focus-within:text-primary transition-colors text-2xl">search</span>
            <input 
              className="w-full bg-surface-container-lowest border border-surface-dim rounded-full py-4 pl-14 pr-6 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 shadow-sm transition-all placeholder:text-outline-variant" 
              placeholder="Cari nama atau spesialisasi (misal: Quarter-life crisis)..." 
              type="text" 
            />
          </div>
          
          {/* Trust Banner */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 pt-4">
            <div className="flex items-center gap-2 text-on-surface-variant bg-surface-container-low px-4 py-2 rounded-full">
              <span className="material-symbols-outlined text-secondary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>shield</span>
              <span className="font-label-sm text-[12px] font-semibold">100% Rahasia Terjamin</span>
            </div>
            <div className="flex items-center gap-2 text-on-surface-variant bg-surface-container-low px-4 py-2 rounded-full">
              <span className="material-symbols-outlined text-primary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
              <span className="font-label-sm text-[12px] font-semibold">Psikolog Berlisensi SIPP</span>
            </div>
            <div className="flex items-center gap-2 text-on-surface-variant bg-surface-container-low px-4 py-2 rounded-full">
              <span className="material-symbols-outlined text-tertiary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>schedule</span>
              <span className="font-label-sm text-[12px] font-semibold">Jadwal Fleksibel</span>
            </div>
          </div>
        </section>

        {/* Filters & Timezone */}
        <section className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex overflow-x-auto gap-3 pb-2 w-full md:w-auto snap-x hide-scrollbar">
            <button className="snap-start shrink-0 bg-primary-container text-on-primary-container px-6 py-2 rounded-full font-label-md text-[14px] font-semibold transition-all hover:shadow-md">Semua</button>
            <button className="snap-start shrink-0 bg-surface-container text-on-surface-variant hover:bg-primary-fixed hover:text-on-primary-fixed px-6 py-2 rounded-full font-label-md text-[14px] font-semibold transition-all border border-surface-dim">Kecemasan</button>
            <button className="snap-start shrink-0 bg-surface-container text-on-surface-variant hover:bg-primary-fixed hover:text-on-primary-fixed px-6 py-2 rounded-full font-label-md text-[14px] font-semibold transition-all border border-surface-dim">Relasi</button>
            <button className="snap-start shrink-0 bg-surface-container text-on-surface-variant hover:bg-primary-fixed hover:text-on-primary-fixed px-6 py-2 rounded-full font-label-md text-[14px] font-semibold transition-all border border-surface-dim">Burnout Kuliah/Kerja</button>
          </div>
          <div className="flex items-center gap-2 bg-surface-container-low border border-surface-dim px-4 py-2 rounded-xl shrink-0">
            <span className="material-symbols-outlined text-outline text-[20px]">public</span>
            <select className="bg-transparent border-none font-label-sm text-[12px] font-semibold text-on-surface-variant focus:ring-0 p-0 pr-6 cursor-pointer outline-none">
              <option>WIB (Jakarta)</option>
              <option>JST (Tokyo)</option>
            </select>
          </div>
        </section>

        {/* Directory Grid */}
        <section className="relative group/carousel pb-20">
          {/* Navigation Arrows */}
          <button className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-surface-container-highest/90 backdrop-blur-md rounded-full items-center justify-center text-primary shadow-lg border border-outline-variant opacity-0 group-hover/carousel:opacity-100 transition-opacity hidden md:flex">
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <button className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-surface-container-highest/90 backdrop-blur-md rounded-full items-center justify-center text-primary shadow-lg border border-outline-variant opacity-0 group-hover/carousel:opacity-100 transition-opacity hidden md:flex">
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
          
          {/* Horizontal Carousel */}
          <div className="flex overflow-x-auto gap-6 snap-x snap-mandatory scroll-smooth hide-scrollbar px-2 py-4">
            {/* Card 1 */}
            <div className="min-w-[280px] md:min-w-[380px] snap-center bg-surface-container-lowest border border-surface-dim rounded-[24px] p-6 shadow-[0_8px_30px_rgba(103,75,181,0.04)] hover:shadow-[0_8px_30px_rgba(103,75,181,0.08)] transition-all flex flex-col h-full">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-primary-container/30 p-1 shrink-0 overflow-hidden">
                  <img alt="Profile" className="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiHrIe7lC8_rMkC0fpx0vzu53C9uqvWq9yFxAv16FO8HyBsmtsSWfJyAzkMlkFRmBo6Nv1ixxE3paNbn4mk8cZ7IEu62W4s2XTB3henDV_WJNZXTsQf7VE2QF84fh9T1OOTHiL4qeSUcVoGirYnhbblOqqile1vxyCbQHRgXzm46OryfwLYbGHMP6uJZHyrWKztEjj7c2CVmNhvKTFxYYXWSsHdohB62QhVEvaVlilZpDjj_PS3ns8dxelmd67GgfLYQ8axGCjLKDC" />
                </div>
                <div>
                  <h3 className="font-headline-md text-[24px] font-semibold text-on-surface">Dr. Sarah K.</h3>
                  <div className="inline-flex items-center gap-1 bg-secondary-container/50 text-on-secondary-container px-2 py-0.5 rounded text-[10px] font-semibold tracking-wider uppercase mt-1">
                    <span className="material-symbols-outlined text-[14px]">psychology</span> Psikolog Klinis
                  </div>
                </div>
              </div>
              <p className="font-body-md text-[16px] text-on-surface-variant italic mb-4 line-clamp-3">"I believe in creating a safe space where we can untangle your thoughts together and find a gentle path forward."</p>
              <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                <span className="bg-surface-container text-on-surface-variant px-3 py-1 rounded-full text-[12px]">Kecemasan</span>
                <span className="bg-surface-container text-on-surface-variant px-3 py-1 rounded-full text-[12px]">CBT</span>
              </div>
              <div className="border-t border-surface-dim pt-4 mt-auto">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-label-sm text-[12px] font-semibold text-on-surface-variant flex items-center gap-1">
                    <span className="text-tertiary-container">⭐ 4.9</span> | 120 sesi
                  </span>
                  <span className="font-label-md text-[14px] font-semibold text-primary">Rp 150.000 <span className="text-xs font-normal text-on-surface-variant">/ sesi</span></span>
                </div>
                <Link href="/profil-psikolog" className="w-full block bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed hover:text-on-secondary-fixed py-3 rounded-full font-label-md text-[14px] transition-colors text-center font-semibold">Lihat Profil & Jadwal</Link>
              </div>
            </div>

            {/* Card 2 */}
            <div className="min-w-[280px] md:min-w-[380px] snap-center bg-surface-container-lowest border border-surface-dim rounded-[24px] p-6 shadow-[0_8px_30px_rgba(103,75,181,0.04)] hover:shadow-[0_8px_30px_rgba(103,75,181,0.08)] transition-all flex flex-col h-full">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-secondary-container/30 p-1 shrink-0 overflow-hidden">
                  <img alt="Profile" className="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3U7jlWtX26iQoKTHEvu9yGBkGjhQQJBEiLhxGHWQZ4skM6uixth01VhaITi7SG8H5GczQBZKFhc85zF-FL7tCWtHgf9gG55IG_RXy64vZgj4cj5tywArKU5ZDFtCGrm9yx9LI6ZlqgvP_7YkWYFesTfEZBDfaM0hdWvHduy0x-ca3GbRuHRz2ocTaQE3PKcayFCOO-kVHDEe6nZCSyzi5wynR-a7kE1MZCLkToH8FVBe4gHlwyO9O7QPr6USl9YvQLAEVhO2rsafY" />
                </div>
                <div>
                  <h3 className="font-headline-md text-[24px] font-semibold text-on-surface">Budi Santoso</h3>
                  <div className="inline-flex items-center gap-1 bg-secondary-container/50 text-on-secondary-container px-2 py-0.5 rounded text-[10px] font-semibold tracking-wider uppercase mt-1">
                    <span className="material-symbols-outlined text-[14px]">psychology</span> Psikolog Klinis
                  </div>
                </div>
              </div>
              <p className="font-body-md text-[16px] text-on-surface-variant italic mb-4 line-clamp-3">"Focusing on practical strategies to navigate burnout and find balance in high-pressure environments."</p>
              <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                <span className="bg-surface-container text-on-surface-variant px-3 py-1 rounded-full text-[12px]">Burnout</span>
                <span className="bg-surface-container text-on-surface-variant px-3 py-1 rounded-full text-[12px]">Karir</span>
              </div>
              <div className="border-t border-surface-dim pt-4 mt-auto">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-label-sm text-[12px] font-semibold text-on-surface-variant flex items-center gap-1">
                    <span className="text-tertiary-container">⭐ 4.8</span> | 85 sesi
                  </span>
                  <span className="font-label-md text-[14px] font-semibold text-primary">Rp 175.000 <span className="text-xs font-normal text-on-surface-variant">/ sesi</span></span>
                </div>
                <Link href="/profil-psikolog" className="w-full block bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed hover:text-on-secondary-fixed py-3 rounded-full font-label-md text-[14px] transition-colors text-center font-semibold">Lihat Profil & Jadwal</Link>
              </div>
            </div>

            {/* Card 3 */}
            <div className="min-w-[280px] md:min-w-[380px] snap-center bg-surface-container-lowest border border-surface-dim rounded-[24px] p-6 shadow-[0_8px_30px_rgba(103,75,181,0.04)] hover:shadow-[0_8px_30px_rgba(103,75,181,0.08)] transition-all flex flex-col h-full">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-tertiary-container/30 p-1 shrink-0 overflow-hidden">
                  <img alt="Profile" className="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFAOR6URSquoo89WxN1CigkEF9ORPURH42cXh_jyVc0kKJIdwQboBQNJ4irYXcm9Mycea6ZjUTRrEzPvUlKR6ht9yoLtXW3UVJ1xRT8EMKvgMqrX4Ya07Te3chWA57l1wx4Ey2raOuoqtZ5oAO9Y_n-OclYTzOIcHWWay-etLkSD07WfzGJl_9ncjAX0jAlZmsQv8aQC1foDnoO_UpdIN8Dse2_KNzNrIf_UapH6GiCD7hOufa1ljkW9CBzOxPypXSZJb49YiO1bbs" />
                </div>
                <div>
                  <h3 className="font-headline-md text-[24px] font-semibold text-on-surface">Nisa M.</h3>
                  <div className="inline-flex items-center gap-1 bg-secondary-container/50 text-on-secondary-container px-2 py-0.5 rounded text-[10px] font-semibold tracking-wider uppercase mt-1">
                    <span className="material-symbols-outlined text-[14px]">psychology</span> Psikolog Klinis
                  </div>
                </div>
              </div>
              <p className="font-body-md text-[16px] text-on-surface-variant italic mb-4 line-clamp-3">"Specializing in relationship dynamics and communication to foster deeper connections."</p>
              <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                <span className="bg-surface-container text-on-surface-variant px-3 py-1 rounded-full text-[12px]">Relasi</span>
                <span className="bg-surface-container text-on-surface-variant px-3 py-1 rounded-full text-[12px]">Keluarga</span>
              </div>
              <div className="border-t border-surface-dim pt-4 mt-auto">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-label-sm text-[12px] font-semibold text-on-surface-variant flex items-center gap-1">
                    <span className="text-tertiary-container">⭐ 5.0</span> | 210 sesi
                  </span>
                  <span className="font-label-md text-[14px] font-semibold text-primary">Rp 200.000 <span className="text-xs font-normal text-on-surface-variant">/ sesi</span></span>
                </div>
                <Link href="/profil-psikolog" className="w-full block bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed hover:text-on-secondary-fixed py-3 rounded-full font-label-md text-[14px] transition-colors text-center font-semibold">Lihat Profil & Jadwal</Link>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center items-center gap-2 mt-6">
            <div className="h-1 w-8 rounded-full bg-primary"></div>
            <div className="h-1 w-8 rounded-full bg-outline-variant"></div>
            <div className="h-1 w-8 rounded-full bg-outline-variant"></div>
          </div>
        </section>
      </main>

      {/* Bottom Navigation (Visible on Mobile, Hidden on Desktop) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-4 pt-2 z-50 bg-surface/90 backdrop-blur-lg border-t border-outline-variant/20 rounded-t-lg shadow-[0_-4px_30px_rgba(103,75,181,0.08)]">
        <Link href="/dashboard" className="flex flex-col items-center justify-center text-on-surface-variant hover:bg-primary-container/40 rounded-xl px-4 py-1 transition-all">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="font-label-sm text-[12px] mt-1">Dashboard</span>
        </Link>
        <Link href="/journal-user" className="flex flex-col items-center justify-center text-on-surface-variant hover:bg-primary-container/40 rounded-xl px-4 py-1 transition-all">
          <span className="material-symbols-outlined">edit_note</span>
          <span className="font-label-sm text-[12px] mt-1">Jurnal</span>
        </Link>
        <Link href="/konseling" className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-xl px-4 py-1 scale-90 transition-all duration-150">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
          <span className="font-label-sm text-[12px] mt-1">Ahli</span>
        </Link>
        <Link href="/profile" className="flex flex-col items-center justify-center text-on-surface-variant hover:bg-primary-container/40 rounded-xl px-4 py-1 transition-all">
          <span className="material-symbols-outlined">person</span>
          <span className="font-label-sm text-[12px] mt-1">Me</span>
        </Link>
      </nav>

      {/* Footer */}
      <footer className="w-full py-xl mt-xl bg-surface-container hidden md:flex flex-col md:flex-row justify-between items-center px-gutter md:px-xl max-w-7xl mx-auto gap-base">
        <div className="font-headline-md text-[24px] font-semibold text-primary">Melek Mental</div>
        <p className="font-body-md text-[16px] text-on-surface-variant text-center md:text-left">© 2024 Melek Mental. A sanctuary for your mind.</p>
        <div className="flex gap-4 font-label-sm text-[12px] font-semibold">
          <Link href="#" className="text-on-surface-variant hover:text-tertiary transition-colors hover:underline decoration-tertiary underline-offset-4">About Us</Link>
          <Link href="#" className="text-on-surface-variant hover:text-tertiary transition-colors hover:underline decoration-tertiary underline-offset-4">Privacy Policy</Link>
          <Link href="#" className="text-on-surface-variant hover:text-tertiary transition-colors hover:underline decoration-tertiary underline-offset-4">Terms</Link>
          <Link href="#" className="text-on-surface-variant hover:text-tertiary transition-colors hover:underline decoration-tertiary underline-offset-4">Help</Link>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
      `}} />

      {/* Chatbot Floating Action */}
      <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end gap-3 pointer-events-none md:pointer-events-auto">
        <div className="bg-surface/90 backdrop-blur-md shadow-xl p-4 rounded-3xl rounded-br-none border border-white/50 max-w-[240px] animate-bounce pointer-events-auto">
          <p className="font-label-md text-[14px] font-semibold text-on-surface-variant">Bingung cari psikolog yang tepat? Yuk, Melek bantu!</p>
        </div>
        <button className="w-14 h-14 bg-primary text-on-primary rounded-full shadow-lg shadow-primary/20 flex items-center justify-center hover:scale-110 transition-transform pointer-events-auto">
          <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
        </button>
      </div>
    </div>
  );
}
