"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const expertQuotes = [
  { text: "Emosi yang tidak diungkapkan tidak akan pernah mati. Mereka dikubur hidup-hidup dan akan muncul nanti dengan cara yang lebih buruk.", author: "Sigmund Freud" },
  { text: "Kerentanan bukanlah kelemahan; ia adalah ukuran terbesar dari keberanian kita.", author: "Brené Brown" },
  { text: "Apa yang kamu sangkal akan menguasaimu. Apa yang kamu terima akan mengubahmu.", author: "Carl Jung" },
  { text: "Berbelaskasihlah pada dirimu sendiri seperti kamu berbelaskasih pada orang lain.", author: "Kristin Neff" },
  { text: "Langkah pertama menuju perubahan adalah kesadaran. Langkah kedua adalah penerimaan.", author: "Nathaniel Branden" },
  { text: "Terkadang hal yang paling berani yang bisa kamu lakukan adalah terus bernapas ketika kamu merasa ingin menyerah.", author: "Ahli Mental" }
];

export default function JournalUser() {
  const [step, setStep] = useState(1);
  const [intensity, setIntensity] = useState(5);
  const [customEmotions, setCustomEmotions] = useState<string[]>([]);
  const [isCustomEmotionOpen, setIsCustomEmotionOpen] = useState(false);
  const [customEmotionInput, setCustomEmotionInput] = useState("");
  
  const [customBodies, setCustomBodies] = useState<string[]>([]);
  const [isCustomBodyOpen, setIsCustomBodyOpen] = useState(false);
  const [customBodyInput, setCustomBodyInput] = useState("");

  const [quoteIndex, setQuoteIndex] = useState(3);
  const [fadeQuote, setFadeQuote] = useState(false);

  useEffect(() => {
    // Update quote on step change
    setFadeQuote(true);
    const timer = setTimeout(() => {
      setQuoteIndex(Math.floor(Math.random() * expertQuotes.length));
      setFadeQuote(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [step]);

  const handleNext = (nextStep: number) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setStep(nextStep);
  };

  const handleStartAnalysis = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setStep(5);
    setTimeout(() => {
      setStep(6);
    }, 3000);
  };

  const handleAddCustomEmotion = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && customEmotionInput.trim()) {
      setCustomEmotions([...customEmotions, customEmotionInput.trim()]);
      setCustomEmotionInput("");
      setIsCustomEmotionOpen(false);
    }
  };

  const handleAddCustomBody = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && customBodyInput.trim()) {
      setCustomBodies([...customBodies, customBodyInput.trim()]);
      setCustomBodyInput("");
      setIsCustomBodyOpen(false);
    }
  };

  return (
    <div className="bg-[#fbf9f2] text-[#1b1c18] min-h-screen flex flex-col relative overflow-hidden font-body-md">
      {/* Background Orbs */}
      <div className="absolute rounded-full blur-[100px] z-0 opacity-60 animate-[float_20s_infinite_alternate_ease-in-out] w-[600px] h-[600px] bg-[#e8ddff] -top-[100px] -right-[100px]"></div>
      <div className="absolute rounded-full blur-[100px] z-0 opacity-60 animate-[float_20s_infinite_alternate_ease-in-out] w-[500px] h-[500px] bg-[#d2ebb6] -bottom-[100px] -left-[100px]" style={{ animationDelay: '-5s' }}></div>
      <div className="absolute rounded-full blur-[100px] z-0 opacity-60 animate-[float_20s_infinite_alternate_ease-in-out] w-[400px] h-[400px] bg-[#ffdcbe] top-[40%] left-[30%]" style={{ animationDelay: '-10s' }}></div>

      {/* Top Navigation */}
      <header className="w-full fixed top-0 left-0 z-50 flex justify-between items-center px-lg py-6 bg-white/10 backdrop-blur-md border-b border-white/20">
        <Link href="/dashboard" className="group flex items-center text-on-surface-variant hover:text-primary transition-all">
          <div className="w-10 h-10 rounded-full flex items-center justify-center group-hover:bg-primary/10 transition-all mr-2">
            <span className="material-symbols-outlined">arrow_back</span>
          </div>
          <span className="font-label-md text-label-md hidden sm:block">Kembali</span>
        </Link>
        <div className="font-headline-md text-headline-md font-extrabold tracking-tighter text-primary">MELEK MENTAL</div>
        <div className="flex items-center gap-base">
          <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-on-surface-variant/10 text-on-surface-variant transition-all hidden sm:flex">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <div className="flex items-center gap-sm p-xs pr-4 bg-white/20 backdrop-blur-md border border-white/40 rounded-full cursor-pointer hover:bg-white/30 transition-all">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLCFstLP_hod8KTcAq5OERfOFwMdcSVbEnQgo-czOFBTDakua8gUO7u5rQhCIXEpQq4hjcdV1Cojjl9JRUbUFalgcAPzLXuzO49wY7K-s1wdN1gkv9JsCfseIJT69IGNHpb6fGqZNb8eRvJA5YVixr6Ll9NUgufI8wkPrMJsERJQ9FzWmc6_Lzz-C9ixnWorRgH8iW6uN6pXofyl2uqlr-wP6rcy-bQ48RJ7P6UePAucSwmDygMUzcZK6GDtnKLJFfM1ALoy1aAam-" alt="Profile" className="w-8 h-8 rounded-full border-2 border-primary/20 object-cover" />
            <span className="font-label-md text-label-md text-on-surface hidden sm:block">Sobat Waras</span>
          </div>
        </div>
      </header>

      {/* Main Experience Area */}
      <main className="w-full max-w-5xl mx-auto px-container-margin pt-[140px] pb-xl flex-grow flex flex-col relative z-10">
        
        {/* Premium Dual Track Progress */}
        <div className="mb-xl flex flex-col items-center gap-4">
          <div className="w-full max-w-2xl h-3 bg-primary/5 rounded-full overflow-hidden relative shadow-inner">
            <div className="absolute inset-y-0 left-0 bg-primary/20 w-full"></div>
            <div 
              className="bg-primary h-full rounded-full transition-all duration-700 ease-out relative shadow-[0_0_20px_2px_rgba(103,75,181,0.6)]" 
              style={{ width: `${step > 4 ? 100 : (step / 4) * 100}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full border-2 border-primary"></div>
            </div>
          </div>
          <p className="text-label-sm font-label-md uppercase tracking-[0.2em] text-outline">
            {step > 4 ? "Selesai" : `Langkah ${step} dari 4`}
          </p>
        </div>

        {/* Wizard Layout Grid */}
        <div className="grid grid-cols-12 gap-lg items-start">
          {/* Dynamic Content Area (Left/Main Focus) */}
          <div className="col-span-12 lg:col-span-8 relative">
            
            {/* Step 1: Brain Dump */}
            {step === 1 && (
              <div className="flex flex-col gap-lg animate-in fade-in slide-in-from-bottom-8 duration-500">
                <div className="flex items-start gap-md">
                  <div className="w-20 h-20 rounded-3xl bg-white/60 backdrop-blur-md shadow-[0_8px_16px_rgba(103,75,181,0.1)] text-primary flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-[40px]">auto_stories</span>
                  </div>
                  <div>
                    <h2 className="font-headline-lg-mobile md:font-headline-lg bg-clip-text text-transparent bg-gradient-to-br from-[#1b1c18] to-[#494552] mb-4">Tuangkan semua isi pikiranmu hari ini.</h2>
                    <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">Ambil napas dalam, dan mulailah bercerita. Apapun yang ada di benakmu saat ini valid dan berharga.</p>
                  </div>
                </div>
                
                <div className="relative p-0.5 rounded-[2.1rem] bg-gradient-to-tr from-primary/30 via-secondary/30 to-tertiary/30">
                  <div className="bg-white/40 backdrop-blur-[50px] border border-white/60 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.08)] rounded-3xl p-md">
                    <textarea 
                      className="w-full min-h-[350px] bg-transparent border-none focus:ring-0 font-body-lg text-body-lg text-on-surface resize-none placeholder:text-outline/40 leading-relaxed outline-none" 
                      placeholder="Tuliskan saja, jangan terlalu dipikirkan..."
                    ></textarea>
                  </div>
                </div>
                
                <div className="flex justify-end mt-4">
                  <button onClick={() => handleNext(2)} className="bg-primary text-on-primary font-label-md text-label-md px-12 py-5 rounded-full flex items-center gap-3 transition-all hover:-translate-y-1 hover:scale-105 hover:shadow-[0_15px_30px_-5px_rgba(103,75,181,0.3)]">
                    Lanjutkan Cerita <span className="material-symbols-outlined">east</span>
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Core Thought */}
            {step === 2 && (
              <div className="flex flex-col gap-lg animate-in fade-in slide-in-from-bottom-8 duration-500">
                <div className="flex items-start gap-md">
                  <div className="w-20 h-20 rounded-3xl bg-white/60 backdrop-blur-md shadow-[0_8px_16px_rgba(103,75,181,0.1)] text-secondary flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-[40px]">psychology</span>
                  </div>
                  <div>
                    <h2 className="font-headline-lg-mobile md:font-headline-lg bg-clip-text text-transparent bg-gradient-to-br from-[#1b1c18] to-[#494552] mb-4">Apa satu hal utama yang kamu pikirkan?</h2>
                    <p className="font-body-lg text-body-lg text-on-surface-variant">Seringkali ada satu kalimat 'inti' yang terus berulang di kepala kita.</p>
                  </div>
                </div>
                
                <div className="bg-white/40 backdrop-blur-[50px] border border-white/60 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.08)] rounded-3xl p-lg flex flex-col gap-8">
                  <div className="relative group">
                    <input className="w-full bg-transparent border-b-2 border-outline-variant focus:border-primary focus:ring-0 font-headline-md text-headline-md text-on-surface py-4 transition-all placeholder:opacity-30 outline-none" placeholder="Contoh: 'Aku merasa tertinggal'" type="text" />
                    <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-primary group-focus-within:w-full transition-all duration-500"></div>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-surface-container-low/50 rounded-2xl border border-white/40">
                    <span className="material-symbols-outlined text-primary">info</span>
                    <p className="text-label-md text-outline italic">Pikiran pertama seringkali memberikan petunjuk paling jujur. Kalau bingung, coba tanyakan: 'Apakah aku merasa sesak di dada?' atau 'Apakah aku merasa lelah secara mental?'</p>
                  </div>
                </div>
                
                <div className="flex justify-between items-center mt-4">
                  <button onClick={() => handleNext(1)} className="text-on-surface-variant font-label-md flex items-center gap-2 px-6 py-3 hover:bg-white/20 rounded-full transition-all">
                    <span className="material-symbols-outlined">west</span> Kembali
                  </button>
                  <button onClick={() => handleNext(3)} className="bg-primary text-on-primary font-label-md text-label-md px-12 py-5 rounded-full transition-all hover:-translate-y-1 hover:scale-105 hover:shadow-[0_15px_30px_-5px_rgba(103,75,181,0.3)]">
                    Berikutnya
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Emotions Cluster */}
            {step === 3 && (
              <div className="flex flex-col gap-lg animate-in fade-in slide-in-from-bottom-8 duration-500">
                <div className="flex items-start gap-md">
                  <div className="w-20 h-20 rounded-3xl bg-white/60 backdrop-blur-md shadow-[0_8px_16px_rgba(103,75,181,0.1)] text-error flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-[40px]">favorite</span>
                  </div>
                  <div>
                    <h2 className="font-headline-lg-mobile md:font-headline-lg bg-clip-text text-transparent bg-gradient-to-br from-[#1b1c18] to-[#494552] mb-4">Validasi perasaanmu saat ini.</h2>
                    <p className="font-body-lg text-body-lg text-on-surface-variant">Pilih emosi yang sedang kamu rasakan. Kamu boleh memilih lebih dari satu.</p>
                  </div>
                </div>
                
                <div className="bg-white/40 backdrop-blur-[50px] border border-white/60 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.08)] rounded-3xl p-lg">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-10">
                    <button className="group p-4 rounded-2xl bg-white/40 border border-white/60 text-left transition-all hover:bg-primary-container/20 hover:border-primary/40 focus:ring-2 focus:ring-primary">
                      <div className="flex justify-between items-start mb-1">
                        <p className="font-label-md text-label-md text-on-surface">Sedih</p>
                        <span className="text-2xl animate-[emoji-float_3s_ease-in-out_infinite]">😔</span>
                      </div>
                      <span className="text-xs text-outline opacity-0 group-hover:opacity-100 transition-opacity">Rasa kehilangan</span>
                    </button>
                    <button className="group p-4 rounded-2xl bg-white/40 border border-white/60 text-left transition-all hover:bg-error-container/20 hover:border-error/40 focus:ring-2 focus:ring-error">
                      <div className="flex justify-between items-start mb-1">
                        <p className="font-label-md text-label-md text-on-surface">Marah</p>
                        <span className="text-2xl animate-[emoji-float_3s_ease-in-out_infinite]">😠</span>
                      </div>
                      <span className="text-xs text-outline opacity-0 group-hover:opacity-100 transition-opacity">Rasa tidak adil</span>
                    </button>
                    <button className="group p-4 rounded-2xl bg-white/40 border border-white/60 text-left transition-all hover:bg-tertiary-container/20 hover:border-tertiary/40 focus:ring-2 focus:ring-tertiary">
                      <div className="flex justify-between items-start mb-1">
                        <p className="font-label-md text-label-md text-on-surface">Cemas</p>
                        <span className="text-2xl animate-[emoji-float_3s_ease-in-out_infinite]">😰</span>
                      </div>
                      <span className="text-xs text-outline opacity-0 group-hover:opacity-100 transition-opacity">Rasa takut</span>
                    </button>
                    <button className="group p-4 rounded-2xl bg-white/40 border border-white/60 text-left transition-all hover:bg-secondary-container/20 hover:border-secondary/40 focus:ring-2 focus:ring-secondary">
                      <div className="flex justify-between items-start mb-1">
                        <p className="font-label-md text-label-md text-on-surface">Bingung</p>
                        <span className="text-2xl animate-[emoji-float_3s_ease-in-out_infinite]">😵💫</span>
                      </div>
                      <span className="text-xs text-outline opacity-0 group-hover:opacity-100 transition-opacity">Kurang kejelasan</span>
                    </button>
                    <button className="group p-4 rounded-2xl bg-white/40 border border-white/60 text-left transition-all hover:bg-surface-variant/50 focus:ring-2 focus:ring-surface-variant">
                      <div className="flex justify-between items-start mb-1">
                        <p className="font-label-md text-label-md text-on-surface">Hampa</p>
                        <span className="text-2xl animate-[emoji-float_3s_ease-in-out_infinite]">😶</span>
                      </div>
                      <span className="text-xs text-outline opacity-0 group-hover:opacity-100 transition-opacity">Kurang gairah</span>
                    </button>
                    
                    {customEmotions.map((emo, idx) => (
                      <button key={idx} className="group p-4 rounded-2xl bg-primary/10 border border-primary text-left transition-all">
                        <p className="font-label-md text-label-md text-primary mb-1">{emo}</p>
                        <span className="text-xs text-primary/60">Kustom</span>
                      </button>
                    ))}

                    {/* Plus Button */}
                    <button 
                      className="group p-4 rounded-2xl bg-primary/5 border-2 border-dashed border-primary/30 flex flex-col items-center justify-center transition-all hover:bg-primary/10 hover:border-primary" 
                      onClick={() => setIsCustomEmotionOpen(!isCustomEmotionOpen)}
                    >
                      <span className="material-symbols-outlined text-primary mb-1">add_circle</span>
                      <span className="font-label-md text-label-md text-primary">Lainnya</span>
                    </button>
                  </div>
                  
                  {isCustomEmotionOpen && (
                    <div className="mb-10 animate-in slide-in-from-top-2">
                      <input 
                        className="w-full bg-white/50 rounded-xl border-primary p-3 focus:ring-primary focus:outline-none focus:ring-2" 
                        onKeyDown={handleAddCustomEmotion}
                        onChange={(e) => setCustomEmotionInput(e.target.value)}
                        value={customEmotionInput}
                        placeholder="Tulis emosi spesifikmu... lalu tekan Enter" 
                        type="text" 
                        autoFocus
                      />
                    </div>
                  )}

                  <div className="pt-6 border-t border-white/40">
                    <div className="flex justify-between items-center mb-6">
                      <span className="font-label-md text-label-md text-on-surface">Seberapa kuat intensitasnya?</span>
                      <div className="flex items-center gap-6">
                        <div className="flex items-center justify-center gap-2">
                          <span 
                            className="font-headline-md text-on-surface font-extrabold transition-all duration-300 origin-center" 
                            style={{ fontSize: '24px', transform: `scale(${1 + (intensity - 5) * 0.1})` }}
                          >{intensity}</span>
                          <span 
                            className="transition-all duration-300 inline-block origin-center" 
                            style={{ 
                              fontSize: '40px', 
                              transform: `scale(${1 + (intensity - 5) * 0.1})`, 
                              filter: `drop-shadow(0 0 ${intensity * 3}px rgba(239, 68, 68, ${intensity * 0.08}))`,
                              opacity: 0.5 + (intensity * 0.05)
                            }}
                          >🔥</span>
                        </div>
                      </div>
                    </div>
                    <input 
                      className="w-full accent-primary h-2 bg-primary/10 rounded-full appearance-none cursor-pointer outline-none" 
                      max="10" 
                      min="1" 
                      type="range" 
                      value={intensity}
                      onChange={(e) => setIntensity(parseInt(e.target.value))}
                    />
                    <div className="flex justify-between mt-3 font-label-sm text-outline uppercase tracking-wider">
                      <span>Tipis</span>
                      <span>Luar Biasa</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center mt-4">
                  <button onClick={() => handleNext(2)} className="text-on-surface-variant font-label-md flex items-center gap-2 px-6 py-3 hover:bg-white/20 rounded-full transition-all">
                    <span className="material-symbols-outlined">west</span> Kembali
                  </button>
                  <button onClick={() => handleNext(4)} className="bg-primary text-on-primary font-label-md text-label-md px-12 py-5 rounded-full transition-all hover:-translate-y-1 hover:scale-105 hover:shadow-[0_15px_30px_-5px_rgba(103,75,181,0.3)]">
                    Satu Langkah Lagi
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Physical Body */}
            {step === 4 && (
              <div className="flex flex-col gap-lg animate-in fade-in slide-in-from-bottom-8 duration-500">
                <div className="flex items-start gap-md">
                  <div className="w-20 h-20 rounded-3xl bg-white/60 backdrop-blur-md shadow-[0_8px_16px_rgba(103,75,181,0.1)] text-tertiary flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-[40px]">accessibility_new</span>
                  </div>
                  <div>
                    <h2 className="font-headline-lg-mobile md:font-headline-lg bg-clip-text text-transparent bg-gradient-to-br from-[#1b1c18] to-[#494552] mb-4">Bagaimana tubuhmu bereaksi?</h2>
                    <p className="font-body-lg text-body-lg text-on-surface-variant">Emosi sering bermanifestasi secara fisik. Dimana kamu merasakannya?</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="group flex items-center p-5 bg-white/40 backdrop-blur-md border border-white/60 shadow-sm rounded-2xl cursor-pointer hover:bg-white/60 transition-all has-[:checked]:bg-primary/5 has-[:checked]:border-primary">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center mr-4 group-has-[:checked]:bg-primary group-has-[:checked]:text-white transition-all shadow-sm">
                      <span className="material-symbols-outlined text-xl">monitor_heart</span>
                    </div>
                    <span className="font-body-md text-on-surface flex-grow">Jantung berdebar</span>
                    <input className="hidden" type="checkbox" />
                  </label>
                  <label className="group flex items-center p-5 bg-white/40 backdrop-blur-md border border-white/60 shadow-sm rounded-2xl cursor-pointer hover:bg-white/60 transition-all has-[:checked]:bg-primary/5 has-[:checked]:border-primary">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center mr-4 group-has-[:checked]:bg-primary group-has-[:checked]:text-white transition-all shadow-sm">
                      <span className="material-symbols-outlined text-xl">air</span>
                    </div>
                    <span className="font-body-md text-on-surface flex-grow">Napas terasa pendek</span>
                    <input className="hidden" type="checkbox" />
                  </label>
                  <label className="group flex items-center p-5 bg-white/40 backdrop-blur-md border border-white/60 shadow-sm rounded-2xl cursor-pointer hover:bg-white/60 transition-all has-[:checked]:bg-primary/5 has-[:checked]:border-primary">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center mr-4 group-has-[:checked]:bg-primary group-has-[:checked]:text-white transition-all shadow-sm">
                      <span className="material-symbols-outlined text-xl">self_improvement</span>
                    </div>
                    <span className="font-body-md text-on-surface flex-grow">Otot bahu tegang</span>
                    <input className="hidden" type="checkbox" />
                  </label>
                  
                  {customBodies.map((body, idx) => (
                    <label key={idx} className="group flex items-center p-5 bg-primary/5 border border-primary shadow-sm rounded-2xl cursor-pointer transition-all">
                      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center mr-4 text-white transition-all shadow-sm">
                        <span className="material-symbols-outlined text-xl">vital_signs</span>
                      </div>
                      <span className="font-body-md text-on-surface flex-grow">{body}</span>
                      <input className="hidden" type="checkbox" defaultChecked />
                    </label>
                  ))}

                  <div className="flex items-center gap-3">
                    <button 
                      className="w-full flex items-center p-5 bg-white/20 border-2 border-dashed border-white/60 rounded-2xl hover:bg-white/40 transition-all group" 
                      onClick={() => setIsCustomBodyOpen(!isCustomBodyOpen)}
                    >
                      <span className="material-symbols-outlined text-outline mr-3 group-hover:text-primary">add_circle</span>
                      <span className="font-label-md text-outline group-hover:text-primary">Lainnya...</span>
                    </button>
                  </div>
                </div>

                {isCustomBodyOpen && (
                  <div className="animate-in slide-in-from-top-2">
                    <input 
                      className="w-full bg-white/50 rounded-xl border-primary p-4 focus:ring-primary focus:outline-none focus:ring-2 shadow-inner" 
                      onKeyDown={handleAddCustomBody}
                      onChange={(e) => setCustomBodyInput(e.target.value)}
                      value={customBodyInput}
                      placeholder="Apa yang kamu rasakan secara fisik? (Tekan enter)" 
                      type="text" 
                      autoFocus
                    />
                  </div>
                )}

                <div className="flex justify-between items-center mt-10">
                  <button onClick={() => handleNext(3)} className="text-on-surface-variant font-label-md flex items-center gap-2 px-6 py-3 hover:bg-white/20 rounded-full transition-all">
                    <span className="material-symbols-outlined">west</span> Kembali
                  </button>
                  <button onClick={handleStartAnalysis} className="bg-gradient-to-r from-primary to-primary-container text-on-primary font-headline-md px-12 py-6 rounded-full flex items-center gap-3 shadow-[0_15px_30px_-5px_rgba(103,75,181,0.4)] transition-all hover:-translate-y-1 hover:scale-105">
                    <span className="material-symbols-outlined text-2xl animate-pulse">auto_awesome</span>
                    Minta Analisis AI
                  </button>
                </div>
              </div>
            )}

            {/* Step 5: Loading State */}
            {step === 5 && (
              <div className="flex flex-col items-center justify-center min-h-[400px] text-center animate-in fade-in duration-500">
                <div className="relative w-32 h-32 mb-lg">
                  <div className="absolute inset-0 border-8 border-primary/10 rounded-full"></div>
                  <div className="absolute inset-0 border-8 border-primary rounded-full border-t-transparent animate-spin"></div>
                  <div className="absolute inset-4 border-8 border-secondary-container rounded-full border-b-transparent animate-[spin_3s_linear_infinite_reverse] opacity-60"></div>
                  <span className="absolute inset-0 flex items-center justify-center material-symbols-outlined text-4xl text-primary animate-pulse">psychology</span>
                </div>
                <h2 className="font-headline-lg bg-clip-text text-transparent bg-gradient-to-br from-[#1b1c18] to-[#494552] mb-4">Menenangkan Pikiran...</h2>
                <p className="font-body-lg text-on-surface-variant max-w-md">AI kami sedang memahami nuansa perasaanmu untuk memberikan insight yang paling empatik.</p>
              </div>
            )}

            {/* Step 6: Results */}
            {step === 6 && (
              <div className="flex flex-col gap-lg animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="text-center lg:text-left mb-md">
                  <h2 className="font-headline-xl bg-clip-text text-transparent bg-gradient-to-br from-[#1b1c18] to-[#494552] mb-2">Insight Untukmu</h2>
                  <p className="font-body-lg text-on-surface-variant">Ruang amanmu sudah membuahkan hasil. Ini perspektif baru untukmu.</p>
                </div>

                <div className="grid grid-cols-1 gap-md">
                  <div className="bg-white/40 backdrop-blur-[50px] border border-white/60 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.08)] rounded-3xl p-lg border-l-[12px] border-l-secondary relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                      <span className="material-symbols-outlined text-8xl">check_circle</span>
                    </div>
                    <div className="flex items-center gap-3 text-secondary mb-4">
                      <span className="material-symbols-outlined">verified</span>
                      <span className="font-label-md uppercase tracking-widest">Validasi Emosi</span>
                    </div>
                    <p className="font-body-lg text-on-surface leading-relaxed">
                      Kamu sedang merasakan <strong className="text-secondary">Kecemasan ({intensity}/10)</strong> yang cukup intens hari ini. Tubuhmu merespons dengan bentuk proteksi alami. Ingat, perasaan ini bersifat sementara, bukan permanen.
                    </p>
                  </div>

                  <div className="bg-primary/5 border border-primary/20 backdrop-blur-3xl rounded-3xl p-lg shadow-inner">
                    <div className="flex items-center gap-3 text-primary mb-4">
                      <span className="material-symbols-outlined">lightbulb</span>
                      <span className="font-label-md uppercase tracking-widest">Perspektif AI</span>
                    </div>
                    <p className="font-body-lg text-on-surface leading-relaxed italic">
                      "Seringkali kita merasa tertinggal karena kita membandingkan 'behind-the-scenes' kita dengan 'highlight reel' orang lain. Hari ini, kamu sudah menang hanya dengan berani mengakui perasaan ini."
                    </p>
                  </div>

                  <div className="bg-secondary-fixed/50 border border-secondary/20 backdrop-blur-3xl rounded-3xl p-lg shadow-inner">
                    <div className="flex items-center gap-3 text-secondary mb-4">
                      <span className="material-symbols-outlined">compare_arrows</span>
                      <span className="font-label-md uppercase tracking-widest">Perbandingan dengan Sesi Terakhir</span>
                    </div>
                    <p className="font-body-lg text-on-surface leading-relaxed">
                      Kamu merasa lebih tenang hari ini dibandingkan kemarin. Intensitas kecemasanmu mulai bisa dikelola, dan kamu menemukan cara untuk menghadapi respons fisikmu. Ini adalah perkembangan yang baik!
                    </p>
                  </div>

                  <div className="bg-white/40 backdrop-blur-[50px] border border-white/60 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.08)] rounded-3xl p-lg">
                    <div className="flex items-center gap-3 text-tertiary mb-6">
                      <span className="material-symbols-outlined">self_improvement</span>
                      <span className="font-label-md uppercase tracking-widest">Langkah Kecil</span>
                    </div>
                    <div className="flex flex-col gap-4">
                      <label className="flex gap-4 items-start bg-white/40 p-4 rounded-2xl cursor-pointer hover:bg-white/60 transition-colors">
                        <input className="mt-1 w-6 h-6 rounded-full text-tertiary focus:ring-tertiary border-white/60 cursor-pointer" type="checkbox" />
                        <span className="font-body-md text-on-surface"><strong>Teknik Grounding 5-4-3-2-1:</strong> Sebutkan 5 benda yang kamu lihat sekarang untuk kembali ke masa kini.</span>
                      </label>
                      <label className="flex gap-4 items-start bg-white/40 p-4 rounded-2xl cursor-pointer hover:bg-white/60 transition-colors">
                        <input className="mt-1 w-6 h-6 rounded-full text-tertiary focus:ring-tertiary border-white/60 cursor-pointer" type="checkbox" />
                        <span className="font-body-md text-on-surface">Minum air putih dengan suhu ruangan secara perlahan.</span>
                      </label>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                  <Link href="/dashboard" className="flex-1 bg-white/60 backdrop-blur-md text-on-surface font-label-md py-6 rounded-2xl hover:bg-white/80 transition-all flex items-center justify-center gap-3 border border-white/40 hover:-translate-y-1 hover:shadow-md">
                    <span className="material-symbols-outlined">save</span> Simpan ke Jurnal
                  </Link>
                  <Link href="/konseling" className="flex-1 bg-primary text-on-primary font-label-md py-6 rounded-2xl flex items-center justify-center gap-3 shadow-xl shadow-primary/20 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/30">
                    <span className="material-symbols-outlined">psychiatry</span> Konsul Ahli
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Context Sidebar (Right/Supporting Info) */}
          <aside className="hidden lg:flex lg:col-span-4 flex-col gap-md sticky top-[140px]">
            <div className="bg-white/40 backdrop-blur-[50px] border border-white/60 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.08)] rounded-3xl p-md">
              <h4 className="font-label-md text-primary mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">history</span>
                Sesi Terakhir
              </h4>
              <div className="flex flex-col gap-2">
                <p className="text-label-sm text-outline">12 Mei 2024</p>
                <p className="font-body-md text-on-surface"><strong>Mood:</strong> Cemas (8/10)</p>
                <p className="text-label-md text-on-surface-variant italic">"Saya merasa kewalahan dengan pekerjaan..."</p>
              </div>
            </div>
            
            <div className="bg-white/40 backdrop-blur-[50px] border border-white/60 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.08)] rounded-3xl p-md">
              <h4 className="font-label-md text-primary mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">tips_and_updates</span>
                Tips Jurnal
              </h4>
              <p className="text-label-md text-on-surface-variant leading-relaxed italic">
                "Jangan khawatir tentang tata bahasa atau ejaan. Ini adalah percakapan dengan dirimu sendiri."
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-secondary-container/30 to-primary-container/30 rounded-3xl p-md border border-white/40 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-white/60 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-sm">security</span>
                </div>
                <span className="font-label-sm text-outline uppercase tracking-wider">Aman & Privat</span>
              </div>
              <p className="text-label-sm text-on-surface-variant">
                Enkripsi end-to-end memastikan hanya kamu yang bisa membaca entri jurnal ini.
              </p>
            </div>
            
            <div className="relative group cursor-pointer overflow-hidden rounded-3xl aspect-square flex flex-col justify-end shadow-md border border-white/30">
              <img 
                alt="Serene environment" 
                className="absolute inset-0 object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkqG8VBX_KB13woW7Aap4NTUaHi-QEVtax_KxcJ5kNLqCcEm3HxhePLEtxQ-g3d1pmUOiv4c2mASKbZ2ImW9KorlQP_t8rR_JG-YfoxBjBVBLChdd3NBYsmfH6lpPLBApe0GQaPKq1j9Sx1Q8gFoTTnqfLnA2M-p_T-enQs2mD4vY-t4yRb_S8wJlEW6otBDvbot4eq8tLVZ5eV7snduYOeGoK-9tmdgyh5iOM8TEdhZ06rJVjfsyCeoyAVlhhIv82dMCtoua0C_f0" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-primary/40 to-transparent opacity-80"></div>
              <div className="relative z-10 p-6 w-full">
                <span className="material-symbols-outlined text-white/40 text-4xl mb-2 block">format_quote</span>
                <p 
                  className={`text-white font-body-md italic mb-4 transition-opacity duration-300 ${fadeQuote ? 'opacity-0' : 'opacity-100'}`}
                >
                  "{expertQuotes[quoteIndex].text}"
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[12px] text-white">person</span>
                  </div>
                  <p 
                    className={`text-white/80 font-label-sm uppercase tracking-wider transition-opacity duration-300 ${fadeQuote ? 'opacity-0' : 'opacity-100'}`}
                  >
                    {expertQuotes[quoteIndex].author}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes float {
            0% { transform: translate(0, 0) scale(1); }
            100% { transform: translate(10%, 10%) scale(1.1); }
        }
        @keyframes emoji-float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
        }
      `}} />
    </div>
  );
}
