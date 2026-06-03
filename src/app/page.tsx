"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  // Simple ScrollSpy logic can be added here if needed

  return (
    <div className="bg-background text-on-background antialiased relative min-h-screen pb-24 md:pb-0">
      <Navbar />
      
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="px-container-margin max-w-7xl mx-auto py-12 md:py-24 relative overflow-hidden" id="beranda">
          <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-primary-fixed rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
          <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-error-container rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
          <div className="absolute top-[20%] left-[20%] w-72 h-72 bg-secondary-fixed-dim rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-4000"></div>
          <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
            <div className="space-y-8 text-center md:text-left">
              <h1 className="font-headline-xl text-headline-xl md:text-5xl lg:text-6xl text-on-background leading-tight">Ruang Aman untuk Mentalmu Hari Ini.</h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg mx-auto md:mx-0">
                Kenali diri lebih baik dengan AI Journaling, temukan ketenangan, dan terhubung dengan psikolog profesional saat kamu butuh bantuan ahli.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link href="/journal-user" className="bg-primary text-on-primary font-label-md text-label-md px-8 py-4 rounded-full shadow-lg shadow-primary/20 hover:shadow-xl hover:scale-105 transition-all duration-300 text-center">
                  Coba Curhat AI
                </Link>
                <button className="bg-surface-container-high text-on-surface font-label-md text-label-md px-8 py-4 rounded-full hover:bg-surface-container-highest transition-all duration-300 text-center">
                  Cari Psikolog
                </button>
              </div>
            </div>
            <div className="relative w-full h-[500px] rounded-[2rem] overflow-hidden glass-card soft-shadow">
              <img 
                alt="Mobile app mockup showing a calm, modern interface" 
                className="w-full h-full object-cover opacity-90 mix-blend-overlay" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzHG3Hs4Dgoue7BaNr4jB1H9HXFeBrwE4hqrUo4xKtkbRE9X_PowMO-CQA1R5gOPvAyBiSvPntGWTUJ4icVwHnxZ40AmHpi9Ckc2iuSEKX7_S8idGQ1si_gopYjYkopIBOZcsJN76XhFchWF9u5q-1SyClz_h-cuhP69rK_AkpNVVFt7RUlcv9t_Kj3jvcVfqAI5SQlYrlxijO1oElzhzwOMHKPbI69KziC82rl6ZVFOq0rvmkDLm5-Jk3T2WpFxbjyXn0NFo9MDG4"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-surface/90 backdrop-blur-sm p-4 rounded-2xl flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-secondary-container">mood</span>
                  </div>
                  <div>
                    <p className="font-label-md text-label-md text-on-surface">Gimana harimu?</p>
                    <p className="font-body-md text-body-md text-on-surface-variant text-sm">Mari catat perasaanmu hari ini.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Box Section */}
        <section className="px-container-margin max-w-7xl mx-auto py-16" id="bento">
          <h2 className="font-headline-lg text-headline-lg text-center mb-12">Kenapa Melek Mental Itu Kunci Pertumbuhanmu?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[240px]">
            {/* AI-Guided Journaling (Large/Feature Card) */}
            <div className="md:col-span-2 md:row-span-2 bg-primary-fixed/40 glass-card p-10 rounded-3xl soft-shadow group relative overflow-hidden flex flex-col justify-between border-primary/10">
              <div className="absolute -right-10 -top-10 w-64 h-64 bg-primary opacity-5 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-surface/80 backdrop-blur-md flex items-center justify-center mb-6 shadow-sm">
                  <span className="material-symbols-outlined text-4xl text-primary">psychology</span>
                </div>
                <h3 className="font-headline-xl text-headline-xl mb-4 leading-tight">AI-Guided Journaling</h3>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">Jurnal cerdas yang didampingi AI dengan perspektif ala psikolog profesional. Bantu kamu melihat masalah dari sudut pandang yang lebih sehat untuk bertumbuh secara personal.</p>
              </div>
              <div className="mt-4 self-start">
                <button className="font-label-md text-label-md text-primary font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                  Coba Sekarang <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </div>
            {/* Mood Tracker (Medium) */}
            <div className="bg-secondary-container/40 glass-card p-8 rounded-3xl soft-shadow group relative overflow-hidden flex flex-col justify-between border-secondary/10">
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-surface/80 backdrop-blur-md flex items-center justify-center mb-4 shadow-sm">
                  <span className="material-symbols-outlined text-2xl text-secondary">monitoring</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-lg leading-tight mb-2">Mood Tracker &amp; To-Do List</h3>
                <p className="font-body-md text-body-md text-on-surface-variant text-sm">Pantau emosimu dan dapatkan rekomendasi aktivitas harian personal.</p>
              </div>
            </div>
            {/* Terintegrasi Psikolog (Medium) */}
            <div className="bg-tertiary-fixed/40 glass-card p-8 rounded-3xl soft-shadow group relative overflow-hidden flex flex-col justify-between border-tertiary/10">
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-surface/80 backdrop-blur-md flex items-center justify-center mb-4 shadow-sm">
                  <span className="material-symbols-outlined text-2xl text-tertiary">volunteer_activism</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-lg leading-tight mb-2">Terintegrasi Psikolog</h3>
                <p className="font-body-md text-body-md text-on-surface-variant text-sm">Akses langsung ke bantuan ahli jika butuh penanganan mendalam.</p>
              </div>
            </div>
            {/* Portal Waras (Wide) */}
            <div className="md:col-span-3 bg-blue-100/40 glass-card p-8 rounded-3xl soft-shadow group relative overflow-hidden flex flex-col md:flex-row items-center gap-8 border-blue-200/30">
              <div className="w-16 h-16 shrink-0 rounded-2xl bg-surface/80 backdrop-blur-md flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-4xl text-blue-600">groups</span>
              </div>
              <div className="flex-1">
                <h3 className="font-headline-md text-headline-md mb-2">Portal Waras: Kamu Gak Sendiri</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">Ruang aman untuk berbagi semangat dengan teman seperjuangan. Bersama-sama kita tumbuh dan lebih sadar akan pentingnya Personal Growth.</p>
              </div>
              <Link href="/portal-waras" className="bg-blue-600 text-white font-label-md px-6 py-3 rounded-full hover:bg-blue-700 transition-colors shadow-sm">Gabung Komunitas</Link>
            </div>
          </div>
        </section>

        {/* Interactive Guest Journal */}
        <GuestJournalSection />

        {/* Portal Waras Community Section Placeholder */}
        <section className="py-24 px-container-margin overflow-hidden" id="komunitas">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h2 className="font-headline-lg text-headline-lg mb-2">Lagi Rame di Portal Waras</h2>
                <p className="font-body-md text-body-md text-on-surface-variant">Diskusi aman tanpa judgement bareng komunitas.</p>
              </div>
              <button className="hidden md:block font-label-md text-label-md text-primary hover:underline">Lihat Semua Topik</button>
            </div>
            {/* Horizontal scroll container */}
            <div className="flex overflow-x-auto gap-6 pb-8 no-scrollbar snap-x snap-mandatory">
              <ThreadCard emoji="🦊" author="AnonUser99" time="2 jam lalu" category="Karir" title="Ngerasa ketinggalan jauh sama temen seangkatan, wajar ga sih?" snippet="Tiap buka sosmed isinya orang promosi jabatan atau nikah. Sementara aku masih stuck di kerjaan yang sama udah 3 tahun..." replies={24} hasDoctor={true} />
              <ThreadCard emoji="🐼" author="SleepyHead" time="5 jam lalu" category="Burnout" title="Tips recover dari burnout parah?" snippet="Badan rasanya lemes banget tiap mau berangkat ngantor. Udah nyoba cuti 2 hari tapi balik kerja tetep sama aja rasanya..." replies={42} hasDoctor={true} />
              <ThreadCard emoji="🦉" author="NightOwl" time="1 hari lalu" category="Relationship" title="Gimana cara sehat buat putus kontak sama ortu toxic?" snippet="Berat banget rasanya mau set boundaries sama keluarga sendiri, tapi mental udah bener-bener ga kuat denger kritikan tiap hari." replies={15} hasDoctor={false} />
            </div>
            <div className="mt-6 text-center sm:hidden">
              <button className="font-label-md text-label-md text-primary border border-outline-variant px-6 py-2 rounded-full hover:bg-surface-container transition-colors">Lihat Semua</button>
            </div>
          </div>
        </section>

        {/* Psikolog Section Placeholder */}
        <section className="bg-primary-fixed/30 py-24 px-container-margin rounded-t-[3rem]" id="psikolog">
          {/* Detailed content omitted for brevity, will implement if necessary or extract to a component */}
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="font-headline-xl text-headline-xl mb-4">Butuh Teman Cerita Ahlinya?</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">Temukan psikolog klinis yang pas buat ngebantu urai benang kusut di kepalamu.</p>
            <button className="bg-primary text-on-primary font-label-md px-6 py-3 rounded-full hover:bg-on-primary-fixed-variant transition-colors shadow-sm">Lihat Semua Psikolog</button>
          </div>
        </section>
        
        {/* Testimonials Placeholder */}
      </main>

      <Footer />

      {/* Floating SOS Panic Button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
        <div className="mb-4 relative animate-bounce">
          <div className="bg-primary-fixed/40 backdrop-blur-md rounded-2xl p-4 soft-shadow border border-white/50 max-w-[200px]">
            <p className="font-label-md text-label-sm text-on-primary-fixed-variant leading-snug font-semibold">
              Bingung pilih psikolog? Tanya aku di sini! ✨
            </p>
          </div>
          <div className="absolute -bottom-2 right-6 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-primary-fixed/40"></div>
        </div>

        {/* Chat Pop-up */}
        {isChatbotOpen && (
          <div className="mb-4 w-72 sm:w-80 bg-surface rounded-3xl soft-shadow border border-outline-variant/30 overflow-hidden flex flex-col">
            <div className="bg-primary p-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-sm">smart_toy</span>
                </div>
                <span className="font-label-md text-on-primary">Chat Melek Mental</span>
              </div>
              <button className="text-on-primary/80 hover:text-on-primary" onClick={() => setIsChatbotOpen(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-4 h-64 overflow-y-auto flex flex-col gap-4 bg-surface-container-lowest">
              <div className="bg-primary-fixed/30 p-3 rounded-2xl rounded-tl-none self-start max-w-[85%]">
                <p className="font-body-md text-sm text-on-surface">Halo! Ada yang bisa dibantu?</p>
              </div>
            </div>
            <div className="p-4 bg-surface border-t border-outline-variant/20 flex gap-2">
              <input className="flex-1 bg-surface-container-low border-none rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-primary/30" placeholder="Tulis pesan..." type="text" />
              <button className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-sm">send</span>
              </button>
            </div>
          </div>
        )}

        {/* Toggle Button */}
        <button 
          className="w-14 h-14 rounded-full bg-primary text-on-primary shadow-lg shadow-primary/30 flex items-center justify-center hover:scale-110 transition-transform duration-300 focus:outline-none"
          onClick={() => setIsChatbotOpen(!isChatbotOpen)}
        >
          <span className="material-symbols-outlined text-2xl">chat</span>
        </button>
      </div>
    </div>
  );
}

function GuestJournalSection() {
  const [inputText, setInputText] = useState("");
  const [showResponse, setShowResponse] = useState(false);

  const handleSubmit = () => {
    if (inputText.trim() !== '') {
      setShowResponse(true);
    }
  };

  return (
    <section className="bg-surface-container-low py-24 px-container-margin" id="jurnal">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-headline-xl text-headline-xl mb-4">Coba Keluarin Semuanya Di Sini...</h2>
        <p className="font-body-md text-body-md text-on-surface-variant mb-8">Nggak perlu login buat nyoba. Tulis aja apa yang kerasa berat hari ini.</p>
        <div className="bg-surface p-6 rounded-2xl soft-shadow text-left">
          {!showResponse ? (
            <div id="input-area">
              <textarea 
                className="w-full bg-surface-container-lowest border-none rounded-2xl p-4 font-body-md text-body-md focus:ring-2 focus:ring-primary/50 resize-none h-40" 
                placeholder="Coba ceritain, apa yang lagi mengganggu pikiranmu hari ini? Atau ada kejadian seru apa?"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              ></textarea>
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="w-full sm:w-1/2">
                  <label className="font-label-sm text-label-sm text-on-surface-variant block mb-2">Level Emosi (1-10)</label>
                  <input className="w-full h-2 bg-surface-variant rounded-full appearance-none cursor-pointer accent-primary" max="10" min="1" type="range" defaultValue="5" />
                </div>
                <button 
                  className="w-full sm:w-auto bg-primary text-on-primary font-label-md text-label-md px-8 py-3 rounded-full hover:bg-on-primary-fixed-variant transition-colors"
                  onClick={handleSubmit}
                >
                  Curhatin Aja
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-6 p-6 bg-primary-fixed/10 rounded-2xl relative overflow-hidden glass-card">
              <div className="filter blur-md opacity-50 select-none">
                <p className="font-body-md text-sm mb-2">Aku ngerti banget rasanya capek pas lagi banyak pikiran. Wajar kok kalau kamu ngerasa kewalahan hari ini...</p>
                <p className="font-body-md text-sm">Coba tarik napas pelan-pelan. Mungkin kamu butuh waktu sebentar buat break dari semuanya. Jangan lupa kamu udah lakuin yang terbaik.</p>
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface/40 backdrop-blur-[2px]">
                <span className="material-symbols-outlined text-4xl text-primary mb-2">lock</span>
                <p className="font-label-md text-label-md text-on-surface font-bold text-center mb-4">Login untuk baca balasan AI &amp; simpan jurnalmu</p>
                <Link href="/login" className="bg-primary text-on-primary font-label-sm px-6 py-2 rounded-full hover:bg-on-primary-fixed-variant transition-colors inline-block mt-4">
                  Masuk / Daftar
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ThreadCard({ emoji, author, time, category, title, snippet, replies, hasDoctor }: any) {
  return (
    <div className="snap-center shrink-0 w-80 md:w-96 bg-surface-container-low p-6 rounded-[2rem] soft-shadow border border-white/50">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-xl">{emoji}</div>
          <div>
            <div className="font-label-md text-label-md text-on-surface font-bold flex items-center gap-1">
              {author} <span className="material-symbols-outlined text-xs text-primary" title="Verified Member">verified</span>
            </div>
            <div className="font-label-sm text-label-sm text-on-surface-variant">{time}</div>
          </div>
        </div>
        <span className="px-2 py-1 bg-surface-container text-xs rounded-md">{category}</span>
      </div>
      <h4 className="font-headline-sm font-semibold mb-2 line-clamp-2">{title}</h4>
      <p className="font-body-md text-body-md text-on-surface-variant text-sm line-clamp-3 mb-4">{snippet}</p>
      <div className="flex items-center gap-4 border-t border-outline-variant/30 pt-4">
        <div className="flex items-center gap-1 text-on-surface-variant">
          <span className="material-symbols-outlined text-sm">chat_bubble</span>
          <span className="text-xs">{replies} balasan</span>
        </div>
        {hasDoctor && (
          <div className="flex items-center gap-1 bg-primary-fixed/50 px-2 py-1 rounded-full">
            <span className="material-symbols-outlined text-[10px] text-primary">local_hospital</span>
            <span className="text-[10px] font-bold text-primary">&lt;Dokter Psikolog/&gt; merespon</span>
          </div>
        )}
      </div>
    </div>
  );
}
