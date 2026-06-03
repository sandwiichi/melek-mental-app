"use client";

import Link from "next/link";
import Image from "next/image";

export default function Notifications() {
  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-body-md antialiased pt-24 pb-32">
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full flex justify-between items-center px-container-margin py-base max-w-7xl mx-auto bg-surface/80 backdrop-blur-md shadow-sm shadow-primary/5 z-50 transition-transform duration-200">
        <Link href="/dashboard" className="font-headline-md text-primary font-bold tracking-tight text-[28px] md:text-[24px] cursor-pointer">
          Melek Mental
        </Link>
        <div className="flex items-center gap-sm">
          <button className="text-on-surface-variant hover:bg-primary-container/20 transition-colors duration-300 p-2 rounded-full">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>notifications</span>
          </button>
          <Link href="/settings" className="text-on-surface-variant hover:bg-primary-container/20 transition-colors duration-300 p-2 rounded-full">
            <span className="material-symbols-outlined">settings</span>
          </Link>
          <Link href="/profile">
            <img 
              alt="User profile picture" 
              className="w-10 h-10 rounded-full object-cover ml-2 shadow-sm border border-outline-variant/30 cursor-pointer" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAewVCJ1XY5bKUwWto9CzlwWOulyshV1eo-Y8X9QAL85irlrQ-tkrhveDopGk7uxS5LSgrKf-ADVoZZ35Eo8KZAnRUKWeFXO-HdS9V9dEioSIeclD9VVsf1Lw_DfouL_HPI9xUQ9jKdnnFM_WGwWwZCwoQGhIDj6f6_bKQR8g57OT8ZamEDuPBQedtYYGkYkYbKHrG0MKcbr8Qu4hmATjXzsVagDePPzONyCbUaTqkKIQEVkvChMo0a3ZtGVDY9OpeBmg414guhVfm" 
            />
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-3xl mx-auto w-full px-container-margin md:px-lg">
        <div className="flex justify-between items-center mb-md">
          <h1 className="font-headline-lg text-[32px] md:text-[48px] text-primary tracking-tight font-bold">Notifikasi</h1>
          <button className="font-label-md text-label-md text-primary hover:bg-primary-container/20 px-4 py-2 rounded-full transition-colors flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">done_all</span> Mark all as read
          </button>
        </div>

        {/* Notification List */}
        <div className="space-y-lg">
          {/* Group: Hari Ini */}
          <section>
            <h2 className="font-label-md text-label-md text-on-surface-variant mb-sm uppercase tracking-wider">Hari Ini</h2>
            <div className="space-y-sm">
              {/* Item 1: Session Reminder (Unread) */}
              <div className="bg-surface-container rounded-[24px] p-md flex gap-md items-start shadow-[0_4px_30px_rgba(103,75,181,0.05)] border border-primary-container/30 relative overflow-hidden transition-transform hover:-translate-y-1 duration-300">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
                <div className="bg-primary-container/30 p-3 rounded-full shrink-0">
                  <span className="material-symbols-outlined text-primary">psychology</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-headline-md text-[18px] text-on-surface">Sesi Konseling</h3>
                    <span className="font-label-sm text-label-sm text-outline">2 jam yang lalu</span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-3">Jangan lupa sesi konselingmu dengan Kak Nabilah jam 14.00 nanti!</p>
                  <button className="bg-gradient-to-r from-primary to-primary-container text-on-primary font-label-md text-label-md px-6 py-2 rounded-full shadow-md shadow-primary/20 hover:opacity-90 transition-opacity">
                    Join
                  </button>
                </div>
              </div>

              {/* Item 2: Community Interaction (Unread) */}
              <div className="bg-surface-container rounded-[24px] p-md flex gap-md items-start shadow-[0_4px_30px_rgba(103,75,181,0.05)] border border-primary-container/30 relative overflow-hidden transition-transform hover:-translate-y-1 duration-300">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
                <div className="bg-secondary-container/50 p-3 rounded-full shrink-0">
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-headline-md text-[18px] text-on-surface">Portal Waras</h3>
                    <span className="font-label-sm text-label-sm text-outline">4 jam yang lalu</span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant">Seseorang memberikan "Pelukan" pada ceritamu di Portal Waras.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Group: Kemarin */}
          <section>
            <h2 className="font-label-md text-label-md text-on-surface-variant mb-sm uppercase tracking-wider">Kemarin</h2>
            <div className="space-y-sm">
              {/* Item 3: Daily Motivation */}
              <div className="bg-surface rounded-[24px] p-md flex gap-md items-start shadow-[0_4px_30px_rgba(0,0,0,0.03)] border border-outline-variant/20 transition-transform hover:-translate-y-1 duration-300">
                <div className="bg-tertiary-container/20 p-3 rounded-full shrink-0">
                  <span className="material-symbols-outlined text-tertiary">format_quote</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-headline-md text-[18px] text-on-surface">Motivasi Harian</h3>
                    <span className="font-label-sm text-label-sm text-outline">Kemarin, 08:00</span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant italic">Kutipan hari ini: "Kamu cukup, apa adanya."</p>
                </div>
              </div>

              {/* Item 4: System Alert */}
              <div className="bg-surface rounded-[24px] p-md flex gap-md items-start shadow-[0_4px_30px_rgba(0,0,0,0.03)] border border-outline-variant/20 transition-transform hover:-translate-y-1 duration-300">
                <div className="bg-surface-container-highest p-3 rounded-full shrink-0">
                  <span className="material-symbols-outlined text-on-surface-variant">auto_awesome</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-headline-md text-[18px] text-on-surface">Jurnal AI</h3>
                    <span className="font-label-sm text-label-sm text-outline">Kemarin, 19:30</span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant">Jurnal AI barumu sudah siap dianalisis.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Group: Minggu Ini */}
          <section>
            <h2 className="font-label-md text-label-md text-on-surface-variant mb-sm uppercase tracking-wider">Minggu Ini</h2>
            <div className="space-y-sm">
              {/* Item 5: Community Interaction */}
              <div className="bg-surface rounded-[24px] p-md flex gap-md items-start shadow-[0_4px_30px_rgba(0,0,0,0.03)] border border-outline-variant/20 transition-transform hover:-translate-y-1 duration-300">
                <div className="bg-primary-container/10 p-3 rounded-full shrink-0">
                  <span className="material-symbols-outlined text-primary">forum</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-headline-md text-[18px] text-on-surface">Komentar Baru</h3>
                    <span className="font-label-sm text-label-sm text-outline">Senin</span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant">3 orang membalas pertanyaanmu tentang "mengelola cemas saat presentasi".</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full flex flex-col items-center justify-center gap-md px-container-margin bg-surface-container-low py-xl mt-auto md:pb-xl pb-[100px]">
        <div className="font-headline-md text-primary opacity-50 mb-4 font-bold">Melek Mental</div>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-4 font-label-sm text-label-sm text-center text-on-surface-variant">
          <a className="hover:text-primary transition-colors cursor-pointer" href="#">Privacy Policy</a>
          <a className="hover:text-primary transition-colors cursor-pointer" href="#">Terms of Service</a>
          <a className="hover:text-primary transition-colors cursor-pointer" href="#">Support</a>
          <a className="hover:text-primary transition-colors cursor-pointer" href="#">Safety Center</a>
        </div>
        <div className="font-label-sm text-label-sm text-center text-secondary mt-4">
          © 2024 Melek Mental. Your digital sanctuary.
        </div>
      </footer>
    </div>
  );
}
