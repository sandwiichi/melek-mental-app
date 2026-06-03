"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function PortalWaras() {
  const [isPersonaModalOpen, setIsPersonaModalOpen] = useState(false);
  const [activeIcon, setActiveIcon] = useState("pets");

  const icons = ["pets", "cruelty_free", "eco", "smart_toy", "psychology_alt"];

  return (
    <div className="antialiased min-h-screen flex flex-col pb-24 md:pb-0">
      {/* Richer Header / Hero Section */}
      <section className="w-full bg-primary-fixed/20 relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-fixed rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary-fixed rounded-full blur-3xl opacity-40 translate-y-1/2 -translate-x-1/4 pointer-events-none"></div>
        
        <div className="max-w-[1200px] mx-auto px-container-margin py-lg md:py-xl relative z-10">
          <div className="max-w-2xl">
            <h1 className="font-headline-xl text-headline-xl text-on-surface md:text-5xl font-extrabold mb-4">Portal Waras</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-6 md:text-xl">Ruang aman tanpa penghakiman. Bagikan bebanmu, temukan dukungan. Semua cerita dijamin anonimitasnya.</p>
            
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <button onClick={() => setIsPersonaModalOpen(true)} className="flex items-center justify-center gap-xs bg-primary text-on-primary font-label-md text-label-md px-6 py-3 rounded-full hover:bg-primary/90 transition-colors shadow-sm">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>edit_note</span>
                Curhat Anonim
              </button>
              <div className="relative flex-grow max-w-md">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
                <input className="w-full pl-12 pr-4 py-3 bg-surface-container-lowest rounded-full border border-outline-variant focus:ring-2 focus:ring-primary focus:border-primary font-body-md text-body-md text-on-surface shadow-sm" placeholder="Cari cerita, topik, atau kata kunci..." type="text" />
              </div>
            </div>
            
            {/* Community Stats */}
            <div className="flex items-center gap-6 mt-4 flex-wrap">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-on-primary-container text-sm">forum</span>
                </div>
                <div>
                  <p className="font-label-md text-label-md text-on-surface">1.2k</p>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">Cerita Hari Ini</p>
                </div>
              </div>
              <div className="w-px h-8 bg-outline-variant/30 hidden md:block"></div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-on-secondary-container text-sm">medical_services</span>
                </div>
                <div>
                  <p className="font-label-md text-label-md text-on-surface">45</p>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">Psikolog Online</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="flex-grow w-full max-w-[1200px] mx-auto px-container-margin py-lg grid grid-cols-1 lg:grid-cols-12 gap-xl relative">
        {/* Left Content Area */}
        <div className="lg:col-span-8 flex flex-col gap-lg">
          {/* Category Filters (Interactive) */}
          <div className="flex gap-sm overflow-x-auto hide-scrollbar pb-2 -mx-container-margin px-container-margin md:mx-0 md:px-0">
            <button className="shrink-0 bg-primary text-on-primary font-label-md text-label-md px-5 py-2.5 rounded-full shadow-md transition-transform hover:-translate-y-0.5">Semua</button>
            <button className="shrink-0 bg-surface-container-lowest border border-outline-variant text-on-surface-variant font-label-md text-label-md px-5 py-2.5 rounded-full transition-all hover:bg-surface-container hover:text-on-surface hover:border-outline">Overthinking</button>
            <button className="shrink-0 bg-surface-container-lowest border border-outline-variant text-on-surface-variant font-label-md text-label-md px-5 py-2.5 rounded-full transition-all hover:bg-surface-container hover:text-on-surface hover:border-outline">Anak Rantau</button>
            <button className="shrink-0 bg-surface-container-lowest border border-outline-variant text-on-surface-variant font-label-md text-label-md px-5 py-2.5 rounded-full transition-all hover:bg-surface-container hover:text-on-surface hover:border-outline">Burnout Kerja</button>
            <button className="shrink-0 bg-surface-container-lowest border border-outline-variant text-on-surface-variant font-label-md text-label-md px-5 py-2.5 rounded-full transition-all hover:bg-surface-container hover:text-on-surface hover:border-outline">Kuliah & Skripsi</button>
            <button className="shrink-0 bg-surface-container-lowest border border-outline-variant text-on-surface-variant font-label-md text-label-md px-5 py-2.5 rounded-full transition-all hover:bg-surface-container hover:text-on-surface hover:border-outline">Relasi</button>
          </div>
          
          {/* Thread Cards Feed */}
          <div className="flex flex-col gap-md">
            {/* Card 1 (Professional Reply) */}
            <article className="glass-card rounded-3xl p-md md:p-6 flex flex-col gap-sm">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-xs">
                  <div className="w-10 h-10 rounded-full bg-tertiary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-tertiary-container text-base">pets</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-on-surface font-bold">KucingLelah</span>
                    <span className="font-label-sm text-label-sm text-outline">2 jam lalu</span>
                  </div>
                </div>
                <span className="bg-surface-variant/50 text-on-surface-variant px-3 py-1.5 rounded-full font-label-sm text-label-sm border border-outline-variant/30">#AnakRantau</span>
              </div>
              <div className="mt-2">
                <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Capek banget bagi waktu kerja shift dan ngerjain tugas kuliah online...</h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">Badan rasanya udah remuk, apalagi jauh dari rumah... Rasanya pengen nyerah tapi inget orang tua di kampung yang udah biayain.</p>
              </div>
              
              {/* Highlighted Professional Reply */}
              <div className="bg-primary-fixed/40 border border-primary-fixed-dim/50 rounded-2xl p-4 mt-3">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-primary text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                  </div>
                  <span className="font-label-md text-label-md text-on-surface font-bold">Dokter Psikolog Membalas</span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant italic pl-8 border-l-2 border-primary/30">"Wajar banget kamu merasa kelelahan, KucingLelah. Jangan lupa bernapas dan kasih jeda buat dirimu sendiri..."</p>
              </div>
              <div className="flex items-center gap-md mt-4 pt-4 border-t border-surface-variant">
                <button className="flex items-center gap-xs text-on-surface-variant hover:text-primary transition-colors group">
                  <div className="w-8 h-8 rounded-full group-hover:bg-primary-container/50 flex items-center justify-center transition-colors">
                    <span className="material-symbols-outlined text-[20px]">volunteer_activism</span>
                  </div>
                  <span className="font-label-md text-label-md">45 Pelukan</span>
                </button>
                <button className="flex items-center gap-xs text-on-surface-variant hover:text-primary transition-colors group">
                  <div className="w-8 h-8 rounded-full group-hover:bg-primary-container/50 flex items-center justify-center transition-colors">
                    <span className="material-symbols-outlined text-[20px]">chat_bubble</span>
                  </div>
                  <span className="font-label-md text-label-md">12 Balasan</span>
                </button>
                <button className="ml-auto flex items-center justify-center w-8 h-8 rounded-full text-on-surface-variant hover:bg-surface-variant hover:text-on-surface transition-colors">
                  <span className="material-symbols-outlined text-[20px]">share</span>
                </button>
              </div>
            </article>

            {/* Card 2 (Relatable) */}
            <article className="glass-card rounded-3xl p-md md:p-6 flex flex-col gap-sm">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-xs">
                  <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-secondary-container text-base">cruelty_free</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-on-surface font-bold">PandaMager</span>
                    <span className="font-label-sm text-label-sm text-outline">5 jam lalu</span>
                  </div>
                </div>
                <span className="bg-surface-variant/50 text-on-surface-variant px-3 py-1.5 rounded-full font-label-sm text-label-sm border border-outline-variant/30">#Overthinking</span>
              </div>
              <div className="mt-2">
                <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Gimana sih caranya berhenti mikirin omongan orang?</h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">Tiap malem mau tidur pasti kepikiran terus omongan temen kerja tadi siang... Padahal dia ngomongnya biasa aja, tapi kok nyangkut banget di kepala ya.</p>
              </div>
              <div className="flex items-center gap-md mt-4 pt-4 border-t border-surface-variant">
                <button className="flex items-center gap-xs text-on-surface-variant hover:text-primary transition-colors group">
                  <div className="w-8 h-8 rounded-full group-hover:bg-primary-container/50 flex items-center justify-center transition-colors">
                    <span className="material-symbols-outlined text-[20px]">volunteer_activism</span>
                  </div>
                  <span className="font-label-md text-label-md">128 Pelukan</span>
                </button>
                <button className="flex items-center gap-xs text-on-surface-variant hover:text-primary transition-colors group">
                  <div className="w-8 h-8 rounded-full group-hover:bg-primary-container/50 flex items-center justify-center transition-colors">
                    <span className="material-symbols-outlined text-[20px]">chat_bubble</span>
                  </div>
                  <span className="font-label-md text-label-md">34 Balasan</span>
                </button>
                <button className="ml-auto flex items-center justify-center w-8 h-8 rounded-full text-on-surface-variant hover:bg-surface-variant hover:text-on-surface transition-colors">
                  <span className="material-symbols-outlined text-[20px]">share</span>
                </button>
              </div>
            </article>
          </div>
        </div>

        {/* Right Sidebar Area */}
        <aside className="lg:col-span-4 flex flex-col gap-md">
          {/* Aturan Ruang Aman Card */}
          <div className="glass-card rounded-3xl p-6 bg-surface-container-lowest/80 border border-outline-variant/30">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-on-primary-container text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>health_and_safety</span>
              </div>
              <h2 className="font-headline-md text-headline-md text-on-surface">Aturan Ruang Aman</h2>
            </div>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-secondary-container flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-on-secondary-container text-[16px]">favorite</span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant">Hormati sesama, dilarang hate speech atau merundung.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-secondary-container flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-on-secondary-container text-[16px]">medical_information</span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant">Dilarang self-diagnosis. Selalu konsultasikan dengan ahli.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-secondary-container flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-on-secondary-container text-[16px]">visibility_off</span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant">Semua cerita bersifat anonim. Jaga privasi diri sendiri dan orang lain.</p>
              </li>
            </ul>
          </div>
          
          {/* Topik Hangat Card */}
          <div className="glass-card rounded-3xl p-6 bg-surface-container-lowest/80 border border-outline-variant/30">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-full bg-tertiary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-on-tertiary-container text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
              </div>
              <h2 className="font-headline-md text-headline-md text-on-surface">Topik Hangat</h2>
            </div>
            <div className="flex flex-col gap-4">
              <a className="group flex flex-col gap-1" href="#">
                <p className="font-label-md text-label-md text-on-surface group-hover:text-primary transition-colors font-bold">#QuarterLifeCrisis</p>
                <p className="font-label-sm text-label-sm text-outline flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">forum</span> 2.4rb perbincangan
                </p>
              </a>
              <a className="group flex flex-col gap-1" href="#">
                <p className="font-label-md text-label-md text-on-surface group-hover:text-primary transition-colors font-bold">#ToxicProductivity</p>
                <p className="font-label-sm text-label-sm text-outline flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">forum</span> 1.8rb perbincangan
                </p>
              </a>
              <a className="group flex flex-col gap-1" href="#">
                <p className="font-label-md text-label-md text-on-surface group-hover:text-primary transition-colors font-bold">#SusahTidur</p>
                <p className="font-label-sm text-label-sm text-outline flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">forum</span> 950 perbincangan
                </p>
              </a>
              <a className="group flex flex-col gap-1" href="#">
                <p className="font-label-md text-label-md text-on-surface group-hover:text-primary transition-colors font-bold">#HubunganKeluarga</p>
                <p className="font-label-sm text-label-sm text-outline flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">forum</span> 820 perbincangan
                </p>
              </a>
            </div>
          </div>
          
          {/* Kontributor Paling Empati Card */}
          <div className="glass-card rounded-3xl p-6 bg-surface-container-lowest/80 border border-outline-variant/30">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-on-secondary-container text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>award_star</span>
              </div>
              <h2 className="font-headline-md text-headline-md text-on-surface">Paling Empati Minggu Ini</h2>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center font-bold text-on-primary-fixed border-2 border-primary">1</div>
                <div className="flex flex-col">
                  <span className="font-label-md text-label-md text-on-surface">BurungHantuBijak</span>
                  <span className="font-label-sm text-label-sm text-primary flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">volunteer_activism</span> 540 Pelukan Diberikan
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center font-bold text-on-surface-variant">2</div>
                <div className="flex flex-col">
                  <span className="font-label-md text-label-md text-on-surface">KuraKuraNinja</span>
                  <span className="font-label-sm text-label-sm text-primary flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">volunteer_activism</span> 420 Pelukan Diberikan
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center font-bold text-on-surface-variant">3</div>
                <div className="flex flex-col">
                  <span className="font-label-md text-label-md text-on-surface">KopiPahit</span>
                  <span className="font-label-sm text-label-sm text-primary flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">volunteer_activism</span> 380 Pelukan Diberikan
                  </span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Persona Modal Overlay */}
      {isPersonaModalOpen && (
        <div className="fixed inset-0 bg-on-background/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4 transition-all">
          <div className="relative z-20 w-full max-w-[420px] mx-auto bg-surface-container-lowest rounded-lg shadow-[0_30px_60px_rgba(103,75,181,0.08)] border border-outline-variant/20 overflow-hidden flex flex-col animate-[modalEnter_0.4s_cubic-bezier(0.16,1,0.3,1)_forwards]">
            {/* Header */}
            <div className="px-md pt-md pb-sm flex items-start justify-between">
              <div className="flex flex-col gap-1">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2">
                  <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>masks</span>
                </div>
                <h2 className="font-headline-md text-headline-md text-on-surface">Tunggu, pakai topengmu dulu! 🎭</h2>
                <p className="font-body-md text-body-md text-on-surface-variant">Identitas aslimu 100% aman dan rahasia di sini.</p>
              </div>
              <button onClick={() => setIsPersonaModalOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-variant transition-colors group">
                <span className="material-symbols-outlined text-[20px] group-hover:rotate-90 transition-transform duration-300">close</span>
              </button>
            </div>
            
            {/* Persona Generator Area */}
            <div className="px-md py-base flex flex-col items-center gap-md">
              <div className="relative group cursor-pointer hover:animate-[subtleBounce_2s_ease-in-out_infinite]">
                <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-primary-container/40 to-secondary-container/60 p-2 shadow-inner border border-white/50 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <div className="w-full h-full bg-surface-container-lowest rounded-full flex items-center justify-center shadow-sm">
                    <span className="material-symbols-outlined text-[48px] text-primary transition-all duration-300" style={{ fontVariationSettings: "'FILL' 1" }}>{activeIcon}</span>
                  </div>
                </div>
                <div className="absolute bottom-0 right-0 bg-surface text-primary border border-outline-variant/30 w-8 h-8 rounded-full flex items-center justify-center shadow-sm">
                  <span className="material-symbols-outlined text-[16px]">edit</span>
                </div>
              </div>
              
              {/* Icon Selectors */}
              <div className="flex gap-3 justify-center">
                {icons.map((icon) => (
                  <button 
                    key={icon}
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110 ${activeIcon === icon ? 'bg-primary border-2 border-surface-container-lowest shadow-sm text-on-primary' : 'bg-surface-container-low border border-outline-variant/30 text-on-surface-variant hover:bg-surface-variant'}`}
                    onClick={() => setActiveIcon(icon)}
                  >
                    <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: activeIcon === icon ? "'FILL' 1" : "'FILL' 0" }}>{icon}</span>
                  </button>
                ))}
              </div>
              
              {/* Username Input */}
              <div className="w-full flex gap-2">
                <div className="relative flex-1">
                  <input className="w-full bg-surface-container border-none rounded-full py-3 px-4 font-label-md text-label-md text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/40 focus:outline-none transition-shadow" placeholder="Nama samaranmu..." type="text" defaultValue="KucingRebahan_99" />
                </div>
                <button className="w-12 h-12 rounded-full bg-primary-container/20 text-primary flex items-center justify-center hover:bg-primary-container/40 transition-colors" title="Acak Nama">
                  <span className="material-symbols-outlined">casino</span>
                </button>
              </div>
            </div>
            
            {/* Dynamic Footer Container */}
            <div className="bg-surface-container-low px-md py-md mt-sm border-t border-outline-variant/20 relative">
              <div className="flex flex-col gap-4 transition-opacity duration-300">
                <div className="flex flex-col gap-4">
                  <button className="w-full flex items-center justify-center gap-2 bg-primary py-4 px-6 rounded-full font-headline-md text-[18px] text-on-primary hover:opacity-90 hover:shadow-lg transition-all duration-200 transform hover:-translate-y-[1px]" onClick={() => setIsPersonaModalOpen(false)}>
                    Simpan Karakter
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  </button>
                  <div className="flex items-center justify-center gap-2 mt-1 text-on-surface-variant/80">
                    <span className="material-symbols-outlined text-[14px]">shield</span>
                    <p className="font-label-sm text-label-sm">Karaktermu akan disimpan secara lokal. Data dirahasiakan.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes subtleBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        @keyframes modalEnter {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}} />
    </div>
  );
}
