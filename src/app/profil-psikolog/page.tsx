"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ProfilPsikolog() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Trigger animation shortly after mount
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  const closeDrawer = () => {
    setIsOpen(false);
    setTimeout(() => {
      router.push("/konseling");
    }, 300);
  };

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen overflow-hidden selection:bg-primary-container selection:text-on-primary-container">
      {/* Background Context: Psychologist Directory (Blurred out) */}
      <div className="fixed inset-0 z-0 select-none pointer-events-none opacity-40 blur-sm">
        {/* Mock TopAppBar */}
        <header className="fixed top-0 w-full z-10 flex justify-between items-center px-gutter py-base max-w-7xl mx-auto left-0 right-0 bg-surface/80 backdrop-blur-md shadow-sm">
          <div className="font-headline-md text-headline-md font-bold text-primary">Melek Mental</div>
          <nav className="hidden md:flex gap-md">
            <span className="text-primary font-bold border-b-2 border-primary pb-1">Psychologists</span>
            <span className="text-on-surface-variant font-medium">Articles</span>
            <span className="text-on-surface-variant font-medium">Journals</span>
            <span className="text-on-surface-variant font-medium">Community</span>
          </nav>
          <div className="flex items-center gap-sm">
            <span className="material-symbols-outlined text-primary">notifications</span>
            <span className="material-symbols-outlined text-primary">account_circle</span>
          </div>
        </header>

        {/* Mock Grid */}
        <main className="pt-[100px] px-container-margin max-w-7xl mx-auto h-full">
          <h1 className="text-[32px] font-bold text-primary mb-md">Find Your Match</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
            {/* Dummy Cards */}
            <div className="bg-surface-container rounded-lg p-md shadow-[0_10px_40px_-10px_rgba(103,75,181,0.1)] h-64"></div>
            <div className="bg-surface-container rounded-lg p-md shadow-[0_10px_40px_-10px_rgba(103,75,181,0.1)] h-64"></div>
            <div className="bg-surface-container rounded-lg p-md shadow-[0_10px_40px_-10px_rgba(103,75,181,0.1)] h-64"></div>
          </div>
        </main>
      </div>

      {/* Overlay / Backdrop */}
      <div 
        className={`fixed inset-0 bg-surface-variant/30 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`} 
        onClick={closeDrawer}
      ></div>

      {/* Slide-over Panel (Drawer) */}
      <div 
        className={`fixed inset-y-0 right-0 w-full md:w-[600px] max-w-full bg-surface shadow-2xl z-50 transform transition-transform duration-500 ease-in-out flex flex-col rounded-l-2xl ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Header (Sticky) */}
        <div className="flex items-center justify-between p-md border-b border-surface-container-high bg-surface/90 backdrop-blur-md sticky top-0 z-10 rounded-tl-2xl">
          <h2 className="text-[24px] font-semibold text-primary">Book a Session</h2>
          <button aria-label="Close" className="p-2 rounded-full hover:bg-surface-container-high transition-colors text-on-surface-variant" onClick={closeDrawer}>
            <span className="material-symbols-outlined text-[24px]">close</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto hide-scrollbar p-md pb-xl">
          {/* Section 1: Profile Info */}
          <section className="flex flex-col items-center text-center mb-xl">
            {/* Avatar */}
            <div className="relative mb-sm">
              <img alt="Kak Nabilah, Psychologist" className="w-32 h-32 rounded-full object-cover border-4 border-primary-container shadow-[0_0_20px_rgba(167,139,250,0.4)]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTYzQX9Mp7GQojymtweNoY-Orjz39shExssGCe0LZTMHAF1Z1TWT2-Sz3Es5qFpQ_8Y9_xYnya0lI2hHY4lGwje1-_FgymE0njK0lLpvGAwPavx4T5bLZF-c48c9Z5oN4JpogRc8j4g1R3FHHsnX4ogUxPjkuCjdBezupXl0yHzbTy-gn4Su6ESIkYCU284XAas66e1LVTU7Cy5rSI6z880ejqO8Vll8aLbzFAErXPq5kcTjdq8pORhL8cvPDokyHg-Jm4LAXpgkro" />
              {/* Verification Badge */}
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-surface px-3 py-1 rounded-full shadow-sm border border-outline-variant flex items-center gap-1 whitespace-nowrap">
                <span className="material-symbols-outlined text-[16px] text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                <span className="font-label-sm text-[12px] font-semibold text-on-surface-variant">&lt;Psikolog Klinis SIPP/&gt;</span>
              </div>
            </div>
            
            <h3 className="font-headline-md text-[24px] font-semibold text-on-surface mt-sm">Kak Nabilah, S.Psi.</h3>
            
            {/* Stats */}
            <div className="flex items-center justify-center gap-4 mt-2 mb-2">
              <div className="flex items-center gap-1 text-on-surface-variant">
                <span className="material-symbols-outlined text-[18px] text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
                <span className="font-label-sm text-[12px] font-semibold">120+ Sesi Berhasil</span>
              </div>
              <div className="w-1 h-1 bg-outline-variant rounded-full"></div>
              <div className="flex items-center gap-1 text-on-surface-variant">
                <span className="material-symbols-outlined text-[18px] text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="font-label-sm text-[12px] font-semibold">4.9 Rating</span>
              </div>
            </div>
            
            {/* Tags */}
            <div className="flex flex-wrap justify-center gap-2 mt-sm">
              <span className="bg-primary-container/30 text-on-primary-container px-3 py-1 rounded-full font-label-sm text-[12px] font-semibold">#Relationship</span>
              <span className="bg-secondary-container/50 text-on-secondary-container px-3 py-1 rounded-full font-label-sm text-[12px] font-semibold">#Prokrastinasi</span>
              <span className="bg-tertiary-container/30 text-on-tertiary-container px-3 py-1 rounded-full font-label-sm text-[12px] font-semibold">#QuarterLifeCrisis</span>
            </div>
            
            {/* Bio */}
            <p className="font-body-md text-[16px] text-on-surface-variant mt-md max-w-md italic">
              "Siap nemenin kamu mengurai benang kusut di kepala pelan-pelan. Ruang aman tanpa di-judge, buat kamu yang butuh didengar."
            </p>
            
            <div className="mt-sm inline-flex items-center gap-2 bg-surface-container px-4 py-2 rounded-full text-on-surface-variant font-label-sm text-[12px] font-semibold">
              <span className="material-symbols-outlined text-[18px]">psychology</span>
              Pendekatan: Cognitive Behavioral Therapy (CBT)
            </div>
          </section>

          <hr className="border-surface-container-high my-lg" />

          {/* Section 2: Booking Flow */}
          <section>
            {/* Timezone */}
            <div className="flex justify-between items-center mb-md">
              <div>
                <h4 className="font-headline-md text-[20px] font-semibold text-primary">Pilih Waktu</h4>
                <Link href="/kalender" className="font-label-sm text-[12px] font-semibold text-secondary hover:underline flex items-center mt-1">
                  Lihat Kalender Lengkap
                  <span className="material-symbols-outlined text-[14px] ml-1">arrow_forward</span>
                </Link>
              </div>
              <div className="bg-surface-container rounded-full p-1 flex items-center font-label-sm text-[12px] font-semibold">
                <button className="px-3 py-1 rounded-full bg-surface shadow-sm text-primary transition-all">WIB (Jakarta)</button>
                <button className="px-3 py-1 rounded-full text-on-surface-variant hover:text-primary transition-all">JST (Tokyo)</button>
              </div>
            </div>

            {/* Date Selector (Horizontal Scroll) */}
            <div className="flex gap-sm overflow-x-auto hide-scrollbar pb-sm mb-md -mx-md px-md">
              {/* Day 1 (Selected) */}
              <label className="cursor-pointer flex-shrink-0 group">
                <input className="peer sr-only" name="date" type="radio" defaultChecked />
                <div className="w-[72px] h-[88px] rounded-2xl flex flex-col items-center justify-center border border-outline-variant transition-all duration-200 peer-checked:bg-primary peer-checked:text-on-primary peer-checked:border-primary group-hover:border-primary group-hover:bg-surface-container-high peer-checked:group-hover:bg-primary">
                  <span className="font-label-sm text-[12px] font-semibold opacity-80">Sen</span>
                  <span className="font-headline-md text-[24px] font-bold mt-1">1</span>
                  <span className="font-label-sm text-[12px] font-semibold opacity-80">Jun</span>
                </div>
              </label>
              
              {/* Day 2 */}
              <label className="cursor-pointer flex-shrink-0 group">
                <input className="peer sr-only" name="date" type="radio" />
                <div className="w-[72px] h-[88px] rounded-2xl flex flex-col items-center justify-center border border-outline-variant transition-all duration-200 peer-checked:bg-primary peer-checked:text-on-primary peer-checked:border-primary group-hover:border-primary group-hover:bg-surface-container-high peer-checked:group-hover:bg-primary">
                  <span className="font-label-sm text-[12px] font-semibold text-on-surface-variant peer-checked:text-on-primary peer-checked:opacity-80 group-hover:text-primary peer-checked:group-hover:text-on-primary">Sel</span>
                  <span className="font-headline-md text-[24px] font-bold mt-1 text-on-surface peer-checked:text-on-primary group-hover:text-primary peer-checked:group-hover:text-on-primary">2</span>
                  <span className="font-label-sm text-[12px] font-semibold text-on-surface-variant peer-checked:text-on-primary peer-checked:opacity-80 group-hover:text-primary peer-checked:group-hover:text-on-primary">Jun</span>
                </div>
              </label>
              
              {/* Day 3 */}
              <label className="cursor-pointer flex-shrink-0 group">
                <input className="peer sr-only" name="date" type="radio" />
                <div className="w-[72px] h-[88px] rounded-2xl flex flex-col items-center justify-center border border-outline-variant transition-all duration-200 peer-checked:bg-primary peer-checked:text-on-primary peer-checked:border-primary group-hover:border-primary group-hover:bg-surface-container-high peer-checked:group-hover:bg-primary">
                  <span className="font-label-sm text-[12px] font-semibold text-on-surface-variant peer-checked:text-on-primary peer-checked:opacity-80 group-hover:text-primary peer-checked:group-hover:text-on-primary">Rab</span>
                  <span className="font-headline-md text-[24px] font-bold mt-1 text-on-surface peer-checked:text-on-primary group-hover:text-primary peer-checked:group-hover:text-on-primary">3</span>
                  <span className="font-label-sm text-[12px] font-semibold text-on-surface-variant peer-checked:text-on-primary peer-checked:opacity-80 group-hover:text-primary peer-checked:group-hover:text-on-primary">Jun</span>
                </div>
              </label>
            </div>

            {/* Time Slots Grid */}
            <div className="grid grid-cols-3 gap-sm mb-lg">
              <label className="cursor-pointer group">
                <input className="peer sr-only" name="time" type="radio" />
                <div className="py-3 text-center rounded-xl border border-outline-variant font-label-md text-[14px] font-semibold text-on-surface-variant transition-all duration-200 group-hover:border-secondary-container group-hover:bg-surface-container peer-checked:bg-secondary-container peer-checked:text-on-secondary-container peer-checked:border-secondary">
                  14:00
                </div>
              </label>
              <label className="cursor-pointer group">
                <input className="peer sr-only" name="time" type="radio" defaultChecked />
                <div className="py-3 text-center rounded-xl border border-outline-variant font-label-md text-[14px] font-semibold text-on-surface-variant transition-all duration-200 group-hover:border-secondary-container group-hover:bg-surface-container peer-checked:bg-secondary-container peer-checked:text-on-secondary-container peer-checked:border-secondary">
                  15:30
                </div>
              </label>
              <label className="cursor-pointer group">
                <input className="peer sr-only" name="time" type="radio" />
                <div className="py-3 text-center rounded-xl border border-outline-variant font-label-md text-[14px] font-semibold text-on-surface-variant transition-all duration-200 group-hover:border-secondary-container group-hover:bg-surface-container peer-checked:bg-secondary-container peer-checked:text-on-secondary-container peer-checked:border-secondary">
                  19:00
                </div>
              </label>
            </div>

            {/* Intake Textarea */}
            <div className="mb-lg">
              <label className="block font-label-md text-[14px] font-semibold text-on-surface mb-sm" htmlFor="intake">Ceritain dikit dong, apa yang lagi mengganjal?</label>
              <textarea 
                className="w-full bg-surface-container-low border-none rounded-xl p-md font-body-md text-[16px] text-on-surface placeholder:text-on-surface-variant/50 focus:ring-2 focus:ring-primary/50 transition-shadow resize-none outline-none" 
                id="intake" 
                placeholder="Cth: Akhir-akhir ini ngerasa gampang capek dan susah fokus kerja..." 
                rows={3}
              ></textarea>
            </div>
            
            <div className="mb-lg">
              <label className="block font-label-md text-[14px] font-semibold text-on-surface mb-sm" htmlFor="expectations">Apa harapanmu dari sesi ini?</label>
              <textarea 
                className="w-full bg-surface-container-low border-none rounded-xl p-md font-body-md text-[16px] text-on-surface placeholder:text-on-surface-variant/50 focus:ring-2 focus:ring-primary/50 transition-shadow resize-none outline-none" 
                id="expectations" 
                placeholder="Misal: Aku ingin dapet tips buat ngurangin overthinking..." 
                rows={3}
              ></textarea>
            </div>

            {/* AI Journal Checkbox Card (Crucial Step) */}
            <label className="flex items-start gap-md p-md bg-primary-fixed/20 rounded-2xl border border-primary-container/30 cursor-pointer hover:bg-primary-fixed/30 transition-colors">
              <div className="pt-1">
                <input defaultChecked className="w-5 h-5 rounded border-primary text-primary focus:ring-primary/50 cursor-pointer accent-primary" type="checkbox" />
              </div>
              <div>
                <span className="block font-label-md text-[14px] font-bold text-on-primary-container mb-1">Izinkan psikolog melihat ringkasan Jurnal AI & Grafik Mood-ku</span>
                <span className="block font-body-md text-[14px] text-on-surface-variant">Biar kamu nggak perlu cerita dari nol lagi. Insight dari jurnalmu aman dan rahasia.</span>
              </div>
            </label>
          </section>

          <hr className="border-surface-container-high my-lg" />

          <section className="mb-lg">
            <h4 className="font-headline-md text-[20px] font-semibold text-primary mb-md">Yang Akan Kamu Dapatkan</h4>
            <div className="flex flex-col gap-sm">
              {/* Item 1 */}
              <div className="flex gap-3 items-start bg-surface-container-low p-3 rounded-xl border border-outline-variant/30">
                <div className="bg-primary-container/20 p-2 rounded-lg text-primary">
                  <span className="material-symbols-outlined text-[20px]">analytics</span>
                </div>
                <div>
                  <span className="block font-label-md text-[14px] font-bold text-on-surface">Laporan Analisis Konseling</span>
                  <span className="block font-body-md text-[13px] text-on-surface-variant mt-0.5">Ringkasan mendalam hasil sesi.</span>
                </div>
              </div>
              
              {/* Item 2 */}
              <div className="flex gap-3 items-start bg-surface-container-low p-3 rounded-xl border border-outline-variant/30">
                <div className="bg-secondary-container/20 p-2 rounded-lg text-secondary">
                  <span className="material-symbols-outlined text-[20px]">checklist</span>
                </div>
                <div>
                  <span className="block font-label-md text-[14px] font-bold text-on-surface">Personal To-Do List</span>
                  <span className="block font-body-md text-[13px] text-on-surface-variant mt-0.5">Tugas harian yang dipersonalisasi untuk membantumu berproses.</span>
                </div>
              </div>
              
              {/* Item 3 */}
              <div className="flex gap-3 items-start bg-surface-container-low p-3 rounded-xl border border-outline-variant/30">
                <div className="bg-tertiary-container/20 p-2 rounded-lg text-tertiary">
                  <span className="material-symbols-outlined text-[20px]">videocam</span>
                </div>
                <div>
                  <span className="block font-label-md text-[14px] font-bold text-on-surface">Akses Rekaman Sesi</span>
                  <span className="block font-body-md text-[13px] text-on-surface-variant mt-0.5">Tonton ulang sesi kapan saja untuk review.</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Footer (Sticky Booking Action) */}
        <div className="p-md border-t border-surface-container-high bg-surface/90 backdrop-blur-md sticky bottom-0 z-10 flex flex-col md:flex-row md:items-center justify-between gap-md rounded-bl-2xl md:rounded-br-2xl">
          <div>
            <span className="block font-label-sm text-[12px] font-semibold text-on-surface-variant">Total Biaya</span>
            <span className="font-headline-md text-[20px] font-bold text-on-surface">Rp 150.000 <span className="text-[14px] font-normal text-on-surface-variant">/ sesi</span></span>
          </div>
          <Link href="/checkout" className="w-full md:w-auto bg-primary text-on-primary font-label-md text-[14px] font-semibold py-4 px-xl rounded-full shadow-[0_10px_40px_-10px_rgba(103,75,181,0.1)] hover:bg-primary/90 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2">
            Konfirmasi & Bayar Sekarang
            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </Link>
        </div>
      </div>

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
