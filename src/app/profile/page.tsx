"use client";

import Link from "next/link";

export default function Profile() {
  return (
    <div className="bg-[#fbf9f2] text-[#1b1c18] min-h-screen relative pb-24 md:pb-0" style={{
      backgroundImage: `radial-gradient(circle at 10% 20%, rgba(167, 139, 250, 0.15) 0%, transparent 40%),
                        radial-gradient(circle at 90% 80%, rgba(210, 235, 182, 0.15) 0%, transparent 40%),
                        radial-gradient(circle at 50% 50%, rgba(253, 185, 117, 0.1) 0%, transparent 60%)`,
      backgroundAttachment: 'fixed'
    }}>
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full flex justify-between items-center px-container-margin py-base max-w-7xl mx-auto bg-surface/80 backdrop-blur-md z-50 shadow-sm shadow-primary/5">
        <Link href="/dashboard" className="font-headline-md text-primary font-bold tracking-tight cursor-pointer">
          Melek Mental
        </Link>
        <div className="flex gap-4">
          <Link href="/notifications" className="text-on-surface-variant hover:bg-primary-container/20 p-2 rounded-full transition-colors duration-300 active:scale-95">
            <span className="material-symbols-outlined">notifications</span>
          </Link>
          <Link href="/settings" className="text-on-surface-variant hover:bg-primary-container/20 p-2 rounded-full transition-colors duration-300 active:scale-95">
            <span className="material-symbols-outlined">settings</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-container-margin pt-24 md:pt-32 pb-xl space-y-md">
        {/* Profile Header & Edit */}
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-md relative">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-md text-center md:text-left z-10 w-full">
            <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-surface shadow-lg overflow-hidden shrink-0">
              <img 
                alt="User Profile" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAw6l6X377Q87Mxx5ZFFybyE8fC6p9enME7RmEfxzDPZzsU_Z9Kwr6xs05iInU3jbqjTclMfTvR4LhUPHkLf3s4UaNhm-k5Ko_9yyjvbjuDzNKfaT6usbZfkhK1bEvAdX99yOjkHnl-m32qr9LIGRQdKBFzYQGKlBIM8N3jd0N72Sa9-hRgSQP1KvJgEBUFlhYnnPnv8OJN2KlxhbKudnJUBi3TPB4hLWsUKaruR9KVUYcRTM2F1wcLGSvMTkzF4pyiSvWjuD3QaUld"
              />
            </div>
            <div className="space-y-xs pt-2">
              <h1 className="font-headline-xl text-headline-xl text-on-surface">Nisa</h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md">Sedang belajar untuk lebih baik setiap hari ✨</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-3">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary-container/50 text-on-secondary-container font-label-sm text-label-sm">
                  <span className="material-symbols-outlined text-[16px]">psychiatry</span>
                  Fokus Perhatian
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-container/30 text-on-primary-container font-label-sm text-label-sm">
                  <span className="material-symbols-outlined text-[16px]">self_improvement</span>
                  Zen Mode
                </span>
              </div>
            </div>
          </div>
          <div className="flex gap-3 w-full md:w-auto z-10 shrink-0 justify-center">
            <button className="flex-1 md:flex-none px-6 py-3 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-md shadow-primary/20 hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">edit</span>
              Edit Profile
            </button>
            <Link href="/" className="flex-1 md:flex-none px-6 py-3 rounded-full bg-surface-container-high text-on-surface font-label-md text-label-md hover:bg-surface-container-highest transition-colors flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">logout</span>
              Logout
            </Link>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter md:gap-md pt-lg">
          {/* Statistik Kamu */}
          <div className="md:col-span-8 bg-surface/60 backdrop-blur-xl border border-surface-variant/50 shadow-[0_8px_32px_0_rgba(103,75,181,0.05)] rounded-lg p-md space-y-md">
            <div className="flex items-center justify-between">
              <h2 className="font-headline-md text-headline-md text-on-surface">Statistik Kamu</h2>
              <span className="material-symbols-outlined text-outline-variant">bar_chart</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-sm">
              <div className="bg-surface/50 rounded-lg p-sm border border-surface-variant/50 flex flex-col items-center justify-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary-container/30 flex items-center justify-center mb-2">
                  <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>menu_book</span>
                </div>
                <span className="font-headline-lg text-headline-lg text-on-surface">42</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">Hari Berjurnal</span>
              </div>
              <div className="bg-surface/50 rounded-lg p-sm border border-surface-variant/50 flex flex-col items-center justify-center text-center">
                <div className="w-12 h-12 rounded-full bg-secondary-container/30 flex items-center justify-center mb-2">
                  <span className="material-symbols-outlined text-secondary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span>
                </div>
                <span className="font-headline-lg text-headline-lg text-on-surface">5</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">Sesi Konseling</span>
              </div>
              <div className="bg-surface/50 rounded-lg p-sm border border-surface-variant/50 flex flex-col items-center justify-center text-center">
                <div className="w-12 h-12 rounded-full bg-tertiary-container/30 flex items-center justify-center mb-2">
                  <span className="material-symbols-outlined text-tertiary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>military_tech</span>
                </div>
                <span className="font-headline-lg text-headline-lg text-on-surface">3</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">Medali Diraih</span>
              </div>
            </div>
          </div>

          {/* Koleksi Medali */}
          <div className="md:col-span-4 bg-surface/60 backdrop-blur-xl border border-surface-variant/50 shadow-[0_8px_32px_0_rgba(103,75,181,0.05)] rounded-lg p-md space-y-md">
            <div className="flex items-center justify-between">
              <h2 className="font-headline-md text-headline-md text-on-surface">Koleksi Medali</h2>
              <span className="material-symbols-outlined text-outline-variant">workspace_premium</span>
            </div>
            <div className="flex flex-col gap-sm">
              <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-surface-container-low transition-colors">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-container to-inverse-primary flex items-center justify-center shrink-0 shadow-sm">
                  <span className="material-symbols-outlined text-on-primary-container text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>history_edu</span>
                </div>
                <div>
                  <p className="font-label-md text-label-md text-on-surface">Pejuang Jurnal</p>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">7 hari berturut-turut</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-surface-container-low transition-colors">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-secondary-container to-secondary-fixed-dim flex items-center justify-center shrink-0 shadow-sm">
                  <span className="material-symbols-outlined text-on-secondary-container text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>hearing</span>
                </div>
                <div>
                  <p className="font-label-md text-label-md text-on-surface">Pendengar Baik</p>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">Ikut sesi group 3x</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-surface-container-low transition-colors">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-tertiary-container to-tertiary-fixed-dim flex items-center justify-center shrink-0 shadow-sm">
                  <span className="material-symbols-outlined text-on-tertiary-container text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>footprint</span>
                </div>
                <div>
                  <p className="font-label-md text-label-md text-on-surface">First Steps</p>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">Menyelesaikan onboarding</p>
                </div>
              </div>
            </div>
            <button className="w-full text-center font-label-md text-label-md text-primary pt-2 hover:underline">
              Lihat Semua Medali
            </button>
          </div>

          {/* Aktivitas Terakhir */}
          <div className="md:col-span-12 bg-surface/60 backdrop-blur-xl border border-surface-variant/50 shadow-[0_8px_32px_0_rgba(103,75,181,0.05)] rounded-lg p-md space-y-md">
            <div className="flex items-center justify-between border-b border-surface-variant/50 pb-sm">
              <h2 className="font-headline-md text-headline-md text-on-surface">Aktivitas Terakhir</h2>
              <span className="material-symbols-outlined text-outline-variant">history</span>
            </div>
            <div className="space-y-sm">
              <div className="flex items-start gap-sm p-sm rounded-lg bg-surface/40 hover:bg-surface-container-low transition-colors border border-transparent hover:border-surface-variant/30">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                  <span className="material-symbols-outlined text-primary text-xl">edit_note</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="font-label-md text-label-md text-on-surface">Jurnal Harian</h3>
                    <span className="font-label-sm text-label-sm text-outline">Hari ini, 08:30</span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-1 line-clamp-2">Hari ini terasa lebih ringan. Pagi tadi sempat meditasi sebentar dan rasanya cukup membantu menenangkan pikiran sebelum mulai kerja...</p>
                </div>
              </div>
              <div className="flex items-start gap-sm p-sm rounded-lg bg-surface/40 hover:bg-surface-container-low transition-colors border border-transparent hover:border-surface-variant/30">
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center shrink-0 mt-1">
                  <span className="material-symbols-outlined text-secondary text-xl">forum</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="font-label-md text-label-md text-on-surface">Sesi Konseling: Dr. Sarah</h3>
                    <span className="font-label-sm text-label-sm text-outline">Kemarin, 14:00</span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-1">Sesi berjalan lancar. Membahas tentang boundary setting di tempat kerja. Dikasih tugas untuk mencoba asertif minggu ini.</p>
                </div>
              </div>
              <div className="flex items-start gap-sm p-sm rounded-lg bg-surface/40 hover:bg-surface-container-low transition-colors border border-transparent hover:border-surface-variant/30">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                  <span className="material-symbols-outlined text-primary text-xl">edit_note</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="font-label-md text-label-md text-on-surface">Jurnal Malam</h3>
                    <span className="font-label-sm text-label-sm text-outline">2 Hari lalu</span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-1 line-clamp-2">Agak overwhelming hari ini karena deadline. Tapi bersyukur masih bisa menyelesaikan semuanya tepat waktu.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer for Web */}
      <footer className="hidden md:flex w-full flex-col items-center justify-center gap-md px-container-margin bg-surface-container-low py-xl mt-auto">
        <div className="font-headline-md text-primary opacity-50">Melek Mental</div>
        <div className="flex flex-wrap justify-center gap-md">
          <a className="font-label-sm text-label-sm text-center text-on-surface-variant hover:text-primary transition-colors cursor-pointer" href="#">Privacy Policy</a>
          <a className="font-label-sm text-label-sm text-center text-on-surface-variant hover:text-primary transition-colors cursor-pointer" href="#">Terms of Service</a>
          <a className="font-label-sm text-label-sm text-center text-on-surface-variant hover:text-primary transition-colors cursor-pointer" href="#">Support</a>
          <a className="font-label-sm text-label-sm text-center text-on-surface-variant hover:text-primary transition-colors cursor-pointer" href="#">Safety Center</a>
        </div>
        <div className="font-label-sm text-label-sm text-center text-secondary">
          © 2024 Melek Mental. Your digital sanctuary.
        </div>
      </footer>
    </div>
  );
}
