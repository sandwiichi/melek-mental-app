"use client";

import { useState } from "react";
import Link from "next/link";

export default function AsupanWaras() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen pb-32">
      {/* Top Navigation (Mobile) */}
      <nav className="w-full sticky top-0 z-50 bg-background/80 backdrop-blur-md shadow-sm md:hidden">
        <div className="flex justify-between items-center px-container-margin py-sm mx-auto">
          <div className="flex items-center shrink-0">
            <Link href="/" className="text-headline-md font-headline-md text-primary">Melek Mental</Link>
          </div>
          <div className="flex items-center gap-gutter shrink-0">
            <button className="text-on-surface-variant p-2 rounded-full hover:bg-surface-container-high transition-colors active:scale-95">
              <span className="material-symbols-outlined">bookmark</span>
            </button>
            <Link href="/notifications" className="text-on-surface-variant p-2 rounded-full hover:bg-surface-container-high transition-colors active:scale-95">
              <span className="material-symbols-outlined">notifications</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Top Navigation (Desktop) */}
      <nav className="w-full sticky top-0 z-50 bg-background/80 backdrop-blur-md shadow-sm hidden md:block">
        <div className="flex justify-between items-center px-container-margin py-sm max-w-[1200px] mx-auto">
          <div className="flex items-center shrink-0">
            <Link href="/" className="text-[24px] font-bold text-primary">Melek Mental</Link>
          </div>
          <div className="hidden md:flex items-center justify-center flex-grow gap-gutter">
            <Link href="/" className="font-label-md text-[14px] text-on-surface-variant opacity-70 scale-95 hover:opacity-100 hover:scale-100 transition-all duration-200">Beranda</Link>
            <Link href="/journal-user" className="font-label-md text-[14px] text-on-surface-variant opacity-70 scale-95 hover:opacity-100 hover:scale-100 transition-all duration-200">Curhat</Link>
            <Link href="/dashboard" className="font-label-md text-[14px] text-on-surface-variant opacity-70 scale-95 hover:opacity-100 hover:scale-100 transition-all duration-200">Konseling</Link>
            <Link href="/asupan-waras" className="font-label-md text-[14px] text-primary font-bold border-b-2 border-primary pb-1">Asupan Waras</Link>
            <Link href="/portal-waras" className="font-label-md text-[14px] text-on-surface-variant opacity-70 scale-95 hover:opacity-100 hover:scale-100 transition-all duration-200">Portal Waras</Link>
          </div>
          <div className="flex items-center gap-gutter shrink-0">
            <button className="text-on-surface-variant p-2 rounded-full hover:bg-surface-container-high transition-colors active:scale-95">
              <span className="material-symbols-outlined">bookmark</span>
            </button>
            <Link href="/notifications" className="text-on-surface-variant p-2 rounded-full hover:bg-surface-container-high transition-colors active:scale-95">
              <span className="material-symbols-outlined">notifications</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-container-margin pt-24 md:pt-32">
        {/* Header Section */}
        <header className="mb-md">
          <h1 className="text-[28px] md:text-[32px] font-bold text-on-background mb-xs tracking-tight">Asupan Waras Hari Ini 🍵</h1>
          <p className="text-[16px] text-on-surface-variant">Bacaan ringan 2 menit untuk tenangkan pikiran.</p>
        </header>

        <div className="relative mb-lg">
          <div className="flex items-center bg-surface-container-low/50 backdrop-blur-md border border-outline-variant/30 rounded-full px-md py-2.5 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
            <span className="material-symbols-outlined text-on-surface-variant mr-2 select-none">search</span>
            <input type="text" placeholder="Cari topik apa hari ini?" className="bg-transparent border-none focus:ring-0 w-full font-body-md text-on-surface placeholder:text-on-surface-variant/60 p-0 outline-none" />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex overflow-x-auto hide-scrollbar gap-sm mb-lg pb-2 -mx-container-margin px-container-margin md:mx-0 md:px-0">
          <button className="whitespace-nowrap px-4 py-2 rounded-full bg-primary text-on-primary font-label-md text-[14px] font-semibold transition-transform active:scale-95 shadow-sm">Semua</button>
          <button className="whitespace-nowrap px-4 py-2 rounded-full bg-surface-container-high text-on-surface-variant font-label-md text-[14px] font-semibold hover:bg-primary-container/20 transition-all active:scale-95">#Prokrastinasi</button>
          <button className="whitespace-nowrap px-4 py-2 rounded-full bg-surface-container-high text-on-surface-variant font-label-md text-[14px] font-semibold hover:bg-primary-container/20 transition-all active:scale-95">#Relasi</button>
          <button className="whitespace-nowrap px-4 py-2 rounded-full bg-surface-container-high text-on-surface-variant font-label-md text-[14px] font-semibold hover:bg-primary-container/20 transition-all active:scale-95">#AnakRantau</button>
          <button className="whitespace-nowrap px-4 py-2 rounded-full bg-surface-container-high text-on-surface-variant font-label-md text-[14px] font-semibold hover:bg-primary-container/20 transition-all active:scale-95">#Mindfulness</button>
        </div>

        {/* Featured Article (Hero) */}
        <article className="relative rounded-xl overflow-hidden mb-lg shadow-sm shadow-primary/10 group cursor-pointer" onClick={() => setIsModalOpen(true)}>
          <div className="absolute inset-0 bg-gradient-to-br from-primary-container/40 via-tertiary-fixed/40 to-secondary-container/40 z-0"></div>
          <img alt="Featured article" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60 z-0 transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCi4fsWIaiFsRArsT3kxiw2_5cafqigNYA4UP2ZUAwcNJKVWrY8_GfMNS13DWIbzYfFuHtHVkoL-ssDTDiZ6KYmgZBMrklNQ8PvKQLAauDa5Y2bWJgnILXDee35sKBBuCnSx7TIpPhkWXB7VILzjn59D58a13Zy1XJic83GW19k5WRk2YLzVWhoFhsMMR9CLVTGSjwSrYRox6WEuH9WH6hA7cRtBiLAfb_Rmqo5pGvuhqpiYXFCrDUoUf2nQiNr1oY4YFWDLIlUKh2A" />
          <div className="relative z-10 p-md md:p-lg flex flex-col justify-end min-h-[300px] md:min-h-[400px]">
            <div className="bg-white/40 backdrop-blur-md p-md rounded-lg max-w-2xl border border-white/20">
              <span className="inline-block px-3 py-1 bg-white/50 rounded-full font-label-sm text-[12px] font-semibold text-primary mb-sm backdrop-blur-sm">#AnakRantau</span>
              <h2 className="text-[24px] md:text-[28px] font-bold text-on-background mb-sm group-hover:text-primary transition-colors leading-tight">Homesick & Burnout di Perantauan? Coba Lakukan 3 Hal Kecil Ini</h2>
              <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-[12px] font-semibold">
                <span>⏳ 3 Min Read</span>
                <button className="flex items-center gap-1 hover:text-primary transition-colors" onClick={(e) => e.stopPropagation()}>
                  <span className="material-symbols-outlined text-[18px]">bookmark_border</span>
                  <span>Simpan</span>
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
          {/* Card 1 */}
          <article className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_4px_30px_rgba(103,75,181,0.05)] border border-surface-container flex flex-col group cursor-pointer transition-transform hover:-translate-y-1">
            <div className="h-48 relative overflow-hidden">
              <img alt="Article thumbnail" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaAQE2dVJgtF5xLdtDCQnc8XDFpFVrAhnrBYUc45_2CwBseVXlHb2q0P6UxdZK9snbh7Lf4sNxShc_LZuKaViCP2v5RqZvO3Pr1ymFI6B78Y7MJrHV1WSyXwG1C6gHKVH470KatiqV3_M6Newd_nktjYUslgv2vCqQNwUci-BhotKqq9RZs1mf0rbEuPnrNvtUFwHUpwmNGJgNhO7XB7VgQwgGvZMFd1goToTpSYvxK_8BOupJzT0ueiOU9ObcbaJan4NfpqP7IAv0" />
              <span className="absolute top-sm left-sm px-3 py-1 bg-surface/90 backdrop-blur-sm rounded-full font-label-sm text-[12px] font-semibold text-secondary">#Relasi</span>
            </div>
            <div className="p-md flex flex-col flex-grow justify-between">
              <div>
                <h3 className="text-[18px] leading-[26px] font-semibold text-on-background mb-xs group-hover:text-primary transition-colors">Seni Melepaskan: Cara Move On Tanpa Terburu-buru</h3>
              </div>
              <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-[12px] font-semibold mt-sm pt-sm border-t border-surface-container">
                <span>⏳ 2 Min Read</span>
                <button className="hover:text-primary transition-colors p-1 rounded-full hover:bg-surface-container">
                  <span className="material-symbols-outlined text-[20px]">bookmark_border</span>
                </button>
              </div>
            </div>
          </article>

          {/* Card 2 */}
          <article className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_4px_30px_rgba(103,75,181,0.05)] border border-surface-container flex flex-col group cursor-pointer transition-transform hover:-translate-y-1">
            <div className="h-48 relative overflow-hidden">
              <img alt="Article thumbnail" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5TDNTYyEM3luzNUcKuiHu6XuAOgTIS-CGquZ89YO2L8y1Q4HLeBlNKTNsp0vMaHiJVFU5EP2M-OiwqtbhvZ7gHuLWH9-AjT74EJ5c6ekWCLeNBHiHGwYzdkDgE0yZodZ_2yhwfXJcjcZswrkefh7DmRggxJafnz2B1zi1j5KcTZA00ItT_mMOE51qcEmS6O_36WUHRR9iXlNmXafiLDQXXTqpYIFUxr38G_kIzyAjtEAzPKEl5AHjyBn4g1sq51t-jy7hE80ESpeR" />
              <span className="absolute top-sm left-sm px-3 py-1 bg-surface/90 backdrop-blur-sm rounded-full font-label-sm text-[12px] font-semibold text-tertiary-container">#Prokrastinasi</span>
            </div>
            <div className="p-md flex flex-col flex-grow justify-between">
              <div>
                <h3 className="text-[18px] leading-[26px] font-semibold text-on-background mb-xs group-hover:text-primary transition-colors">Kenapa Kita Suka Menunda Kerjaan Saat Lelah?</h3>
              </div>
              <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-[12px] font-semibold mt-sm pt-sm border-t border-surface-container">
                <span>⏳ 4 Min Read</span>
                <button className="hover:text-primary transition-colors p-1 rounded-full hover:bg-surface-container">
                  <span className="material-symbols-outlined text-[20px]">bookmark_border</span>
                </button>
              </div>
            </div>
          </article>

          {/* Card 3 */}
          <article className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_4px_30px_rgba(103,75,181,0.05)] border border-surface-container flex flex-col group cursor-pointer transition-transform hover:-translate-y-1">
            <div className="h-48 relative overflow-hidden">
              <img alt="Article thumbnail" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCS3xE8vAoc-zLP_XMF4C7Hr_bTaMwbw8BKzor1HKLZMp-za6b2Wj3JDD9-rqLp7RTYaBkPFDEAJ3nput9i-Sx4njh3rwDgD3piFF6pMQsStzHPZB50Wn65zjybyF6jAswg2a4lQ1LV1pp99-cnIZuU2uIuFt4XoBgclU0j5PtcE39vGsxO0aw7XGosGIQ-6JwjJUhuPIDsT0EDecuAe2KUwklauIWRXjup4Z7C5E6mvh6TDnRDW0-cV2uLmSZcVIGdteq3nWcBDXvv" />
              <span className="absolute top-sm left-sm px-3 py-1 bg-surface/90 backdrop-blur-sm rounded-full font-label-sm text-[12px] font-semibold text-primary">#CBT</span>
            </div>
            <div className="p-md flex flex-col flex-grow justify-between">
              <div>
                <h3 className="text-[18px] leading-[26px] font-semibold text-on-background mb-xs group-hover:text-primary transition-colors">Beda Asumsi dan Fakta Biar Nggak Overthinking</h3>
              </div>
              <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-[12px] font-semibold mt-sm pt-sm border-t border-surface-container">
                <span>⏳ 3 Min Read</span>
                <button className="hover:text-primary transition-colors p-1 rounded-full hover:bg-surface-container">
                  <span className="material-symbols-outlined text-[20px]">bookmark_border</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </main>

      {/* Interactive Carousel Reader Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 transition-opacity duration-300">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-surface-dim/80 backdrop-blur-md" onClick={() => setIsModalOpen(false)}></div>
          
          {/* Modal Content */}
          <div className="absolute inset-0 md:inset-y-md md:inset-x-auto md:w-[450px] md:mx-auto bg-surface-container-lowest md:rounded-xl shadow-2xl overflow-hidden flex flex-col transform transition-transform duration-500 ease-out">
            {/* Modal Header */}
            <div className="px-md py-sm flex justify-between items-center border-b border-surface-container bg-white/40 backdrop-blur-md z-10 relative">
              <span className="font-label-md text-[14px] font-semibold text-on-surface-variant">Slide 2 of 4</span>
              <button className="p-2 bg-surface-container rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors active:scale-95" onClick={() => setIsModalOpen(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            {/* Slide Content */}
            <div className="flex-grow relative overflow-hidden bg-gradient-to-b from-primary-fixed/20 to-surface">
              {/* Progress Bar */}
              <div className="absolute top-0 left-0 w-full flex gap-1 px-md py-2 z-10">
                <div className="h-1 bg-primary rounded-full flex-1"></div>
                <div className="h-1 bg-primary rounded-full flex-1"></div>
                <div className="h-1 bg-surface-variant rounded-full flex-1"></div>
                <div className="h-1 bg-surface-variant rounded-full flex-1"></div>
              </div>
              
              {/* Slide Body */}
              <div className="h-full flex flex-col justify-center px-lg pb-xl pt-md relative z-0">
                <div className="bg-white/60 backdrop-blur-lg p-lg rounded-2xl shadow-[0_8px_32px_rgba(103,75,181,0.08)] border border-white/40">
                  <h2 className="text-[28px] text-primary mb-md font-extrabold leading-tight">1. Validasi Rasa Lelahmu</h2>
                  <p className="text-[18px] text-on-surface mb-sm leading-relaxed">Nggak apa-apa merasa capek. Homesick itu wajar, bukan berarti kamu lemah atau gagal beradaptasi.</p>
                  <p className="text-[18px] text-on-surface leading-relaxed">Beri dirimu izin untuk istirahat sejenak tanpa rasa bersalah. Peluk dirimu sendiri.</p>
                </div>
              </div>
              
              {/* Navigation Arrows */}
              <button className="absolute left-sm top-1/2 -translate-y-1/2 p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-md text-primary hover:bg-white active:scale-90 transition-all z-10">
                <span className="material-symbols-outlined text-[28px]">chevron_left</span>
              </button>
              <button className="absolute right-sm top-1/2 -translate-y-1/2 p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-md text-primary hover:bg-white active:scale-90 transition-all z-10">
                <span className="material-symbols-outlined text-[28px]">chevron_right</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
      `}} />
    </div>
  );
}
