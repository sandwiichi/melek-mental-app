"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const expertQuotes = [
  { text: "Emosi yang tidak diungkapkan tidak akan pernah mati. Mereka dikubur hidup-hidup dan akan muncul nanti dengan cara yang lebih buruk.", author: "Sigmund Freud" },
  { text: "Kerentanan bukanlah kelemahan; ia adalah ukuran terbesar dari keberanian kita.", author: "Brené Brown" },
  { text: "Apa yang kamu sangkal akan menguasaimu. Apa yang kamu terima akan mengubahmu.", author: "Carl Jung" },
  { text: "Berbelaskasihlah pada dirimu sendiri seperti kamu berbelaskasih pada orang lain.", author: "Kristin Neff" },
  { text: "Langkah pertama menuju perubahan adalah kesadaran. Langkah kedua adalah penerimaan.", author: "Nathaniel Branden" },
  { text: "Terkadang hal yang paling berani yang bisa kamu lakukan adalah terus bernapas ketika kamu merasa ingin menyerah.", author: "Ahli Mental" }
];

export default function Journal() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [quote, setQuote] = useState(expertQuotes[0]);
  const [fadeQuote, setFadeQuote] = useState(true);
  
  const [intensity, setIntensity] = useState(5);
  const [showCustomEmotion, setShowCustomEmotion] = useState(false);
  const [customEmotionInput, setCustomEmotionInput] = useState("");
  const [customEmotions, setCustomEmotions] = useState<string[]>([]);
  
  const [showCustomBody, setShowCustomBody] = useState(false);
  const [customBodyInput, setCustomBodyInput] = useState("");
  const [customBodies, setCustomBodies] = useState<string[]>([]);

  useEffect(() => {
    updateQuote();
  }, [currentStep]);

  const updateQuote = () => {
    setFadeQuote(false);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * expertQuotes.length);
      setQuote(expertQuotes[randomIndex]);
      setFadeQuote(true);
    }, 300);
  };

  const nextStep = (stepNumber: number) => {
    setCurrentStep(stepNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const prevStep = (stepNumber: number) => {
    setCurrentStep(stepNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startAnalysis = () => {
    nextStep(5);
    setTimeout(() => {
      nextStep(6);
    }, 3000);
  };

  const handleAddCustomEmotion = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && customEmotionInput.trim()) {
      setCustomEmotions([...customEmotions, customEmotionInput.trim()]);
      setCustomEmotionInput("");
      setShowCustomEmotion(false);
    }
  };

  const handleAddCustomBody = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && customBodyInput.trim()) {
      setCustomBodies([...customBodies, customBodyInput.trim()]);
      setCustomBodyInput("");
      setShowCustomBody(false);
    }
  };

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col premium-bg font-sans overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container">
      {/* Background Orbs */}
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div class="orb orb-3"></div>

      {/* Top Navigation */}
      <header className="w-full fixed top-0 left-0 z-50 flex justify-between items-center px-lg py-6 bg-white/10 backdrop-blur-md border-b border-white/20">
        <button onClick={() => router.back()} className="group flex items-center text-on-surface-variant hover:text-primary transition-all">
          <div className="w-10 h-10 rounded-full flex items-center justify-center group-hover:bg-primary/10 transition-all mr-2">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>arrow_back</span>
          </div>
          <span className="font-label-md text-[14px] font-semibold">Kembali</span>
        </button>
        <div className="font-headline-md text-[24px] font-extrabold tracking-tighter text-primary">MELEK MENTAL</div>
        <Link href="/login" className="font-label-md text-[14px] font-semibold text-on-primary bg-primary hover:brightness-110 px-8 py-3 rounded-full btn-premium shadow-lg shadow-primary/20">
          Login
        </Link>
      </header>

      {/* Main Experience Area */}
      <main className="w-full max-w-5xl mx-auto px-container-margin pt-[140px] pb-xl flex-grow flex flex-col relative z-10">
        
        {/* Premium Dual Track Progress */}
        <div className="mb-xl flex flex-col items-center gap-4">
          <div className="w-full max-w-2xl h-3 dual-track-progress rounded-full overflow-hidden relative" id="progress-container">
            <div className="absolute inset-y-0 left-0 bg-primary/20 w-full"></div>
            <div 
              className="bg-primary h-full rounded-full transition-all duration-700 ease-out relative progress-glow-indicator" 
              style={{ width: `${Math.min(currentStep / 4 * 100, 100)}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full border-2 border-primary"></div>
            </div>
          </div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-outline">
            {currentStep <= 4 ? `Langkah ${currentStep} dari 4` : 'Selesai'}
          </p>
        </div>

        {/* Wizard Layout Grid */}
        <div className="grid grid-cols-12 gap-lg items-start">
          
          {/* Dynamic Content Area (Left/Main Focus) */}
          <div className="col-span-12 lg:col-span-8 relative min-h-[500px]">
            
            {/* Step 1: Brain Dump */}
            <div className={`step-transition flex flex-col gap-lg absolute w-full ${currentStep === 1 ? 'step-visible' : 'step-hidden'}`}>
              <div className="flex items-start gap-md">
                <div className="w-20 h-20 rounded-3xl icon-glass text-primary flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-[40px]">auto_stories</span>
                </div>
                <div>
                  <h2 className="text-[32px] md:text-[48px] font-bold text-gradient mb-4 leading-tight tracking-tight">Tuangkan semua isi pikiranmu hari ini.</h2>
                  <p className="font-body-lg text-[20px] text-on-surface-variant max-w-xl leading-relaxed">Ambil napas dalam, dan mulailah bercerita. Apapun yang ada di benakmu saat ini valid dan berharga.</p>
                </div>
              </div>
              <div className="glow-border">
                <div className="glass-card-premium rounded-3xl p-md">
                  <textarea className="w-full min-h-[350px] bg-transparent border-none focus:ring-0 font-body-lg text-[20px] text-on-surface resize-none placeholder:text-outline/40 leading-relaxed outline-none" placeholder="Tuliskan saja, jangan terlalu dipikirkan..."></textarea>
                </div>
              </div>
              <div className="flex justify-end mt-4">
                <button className="bg-primary text-on-primary font-label-md text-[14px] font-semibold px-12 py-5 rounded-full btn-premium flex items-center gap-3" onClick={() => nextStep(2)}>
                  Lanjutkan Cerita <span className="material-symbols-outlined">east</span>
                </button>
              </div>
            </div>

            {/* Step 2: Core Thought */}
            <div className={`step-transition flex flex-col gap-lg absolute w-full ${currentStep === 2 ? 'step-visible' : 'step-hidden'}`}>
              <div className="flex items-start gap-md">
                <div className="w-20 h-20 rounded-3xl icon-glass text-secondary flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-[40px]">psychology</span>
                </div>
                <div>
                  <h2 className="text-[32px] md:text-[48px] font-bold text-gradient mb-4 leading-tight tracking-tight">Apa satu hal utama yang kamu pikirkan?</h2>
                  <p className="font-body-lg text-[20px] text-on-surface-variant leading-relaxed">Seringkali ada satu kalimat 'inti' yang terus berulang di kepala kita.</p>
                </div>
              </div>
              <div className="glass-card-premium rounded-3xl p-lg flex flex-col gap-8">
                <div className="relative group">
                  <input className="w-full bg-transparent border-b-2 border-outline-variant focus:border-primary outline-none font-headline-md text-[24px] font-semibold text-on-surface py-4 transition-all placeholder:opacity-30" placeholder="Contoh: 'Aku merasa tertinggal'" type="text" />
                  <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-primary group-focus-within:w-full transition-all duration-500"></div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-surface-container-low/50 rounded-2xl border border-white/40">
                  <span className="material-symbols-outlined text-primary">info</span>
                  <p className="text-[14px] font-semibold text-outline italic">Pikiran pertama seringkali memberikan petunjuk paling jujur. Kalau bingung, coba tanyakan: 'Apakah aku merasa sesak di dada?' atau 'Apakah aku merasa lelah secara mental?'</p>
                </div>
              </div>
              <div className="flex justify-between items-center mt-4">
                <button className="text-on-surface-variant font-label-md text-[14px] font-semibold flex items-center gap-2 px-6 py-3 hover:bg-white/20 rounded-full transition-all" onClick={() => prevStep(1)}>
                  <span className="material-symbols-outlined">west</span> Kembali
                </button>
                <button className="bg-primary text-on-primary font-label-md text-[14px] font-semibold px-12 py-5 rounded-full btn-premium" onClick={() => nextStep(3)}>
                  Berikutnya
                </button>
              </div>
            </div>

            {/* Step 3: Emotions Cluster */}
            <div className={`step-transition flex flex-col gap-lg absolute w-full ${currentStep === 3 ? 'step-visible' : 'step-hidden'}`}>
              <div className="flex items-start gap-md">
                <div className="w-20 h-20 rounded-3xl icon-glass text-error flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-[40px]">favorite</span>
                </div>
                <div>
                  <h2 className="text-[32px] md:text-[48px] font-bold text-gradient mb-4 leading-tight tracking-tight">Validasi perasaanmu saat ini.</h2>
                  <p className="font-body-lg text-[20px] text-on-surface-variant leading-relaxed">Pilih emosi yang sedang kamu rasakan. Kamu boleh memilih lebih dari satu.</p>
                </div>
              </div>
              <div className="glass-card-premium rounded-3xl p-lg">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-10">
                  <button className="emotion-chip group p-4 rounded-2xl bg-white/40 border border-white/60 text-left transition-all hover:bg-primary-container/20 hover:border-primary/40 focus:ring-2 focus:ring-primary">
                    <div className="flex justify-between items-start mb-1"><p className="font-label-md text-[14px] font-semibold text-on-surface">Sedih</p><span className="text-2xl emoji-float inline-block">😔</span></div><span className="text-xs text-outline opacity-0 group-hover:opacity-100 transition-opacity block">Rasa kehilangan</span>
                  </button>
                  <button className="emotion-chip group p-4 rounded-2xl bg-white/40 border border-white/60 text-left transition-all hover:bg-error-container/20 hover:border-error/40 focus:ring-2 focus:ring-error">
                    <div className="flex justify-between items-start mb-1"><p className="font-label-md text-[14px] font-semibold text-on-surface">Marah</p><span className="text-2xl emoji-float inline-block">😠</span></div><span className="text-xs text-outline opacity-0 group-hover:opacity-100 transition-opacity block">Rasa tidak adil</span>
                  </button>
                  <button className="emotion-chip group p-4 rounded-2xl bg-white/40 border border-white/60 text-left transition-all hover:bg-tertiary-container/20 hover:border-tertiary/40 focus:ring-2 focus:ring-tertiary">
                    <div className="flex justify-between items-start mb-1"><p className="font-label-md text-[14px] font-semibold text-on-surface">Cemas</p><span className="text-2xl emoji-float inline-block">😰</span></div><span className="text-xs text-outline opacity-0 group-hover:opacity-100 transition-opacity block">Rasa takut</span>
                  </button>
                  <button className="emotion-chip group p-4 rounded-2xl bg-white/40 border border-white/60 text-left transition-all hover:bg-secondary-container/20 hover:border-secondary/40 focus:ring-2 focus:ring-secondary">
                    <div className="flex justify-between items-start mb-1"><p className="font-label-md text-[14px] font-semibold text-on-surface">Bingung</p><span className="text-2xl emoji-float inline-block">😵‍💫</span></div><span className="text-xs text-outline opacity-0 group-hover:opacity-100 transition-opacity block">Kurang kejelasan</span>
                  </button>
                  <button className="emotion-chip group p-4 rounded-2xl bg-white/40 border border-white/60 text-left transition-all hover:bg-surface-variant/50 focus:ring-2 focus:ring-surface-variant">
                    <div className="flex justify-between items-start mb-1"><p className="font-label-md text-[14px] font-semibold text-on-surface">Hampa</p><span className="text-2xl emoji-float inline-block">😶</span></div><span className="text-xs text-outline opacity-0 group-hover:opacity-100 transition-opacity block">Kurang gairah</span>
                  </button>
                  
                  {customEmotions.map((em, idx) => (
                    <button key={idx} className="emotion-chip p-4 rounded-2xl bg-primary/10 border border-primary text-left transition-all">
                      <p className="font-label-md text-[14px] font-semibold text-primary mb-1">{em}</p>
                      <span className="text-xs text-primary/60">Kustom</span>
                    </button>
                  ))}

                  <button className="group p-4 rounded-2xl bg-primary/5 border-2 border-dashed border-primary/30 flex flex-col items-center justify-center transition-all hover:bg-primary/10 hover:border-primary" onClick={() => setShowCustomEmotion(true)}>
                    <span className="material-symbols-outlined text-primary mb-1">add_circle</span>
                    <span className="font-label-md text-[14px] font-semibold text-primary">Lainnya</span>
                  </button>
                </div>
                
                {showCustomEmotion && (
                  <div className="mb-10">
                    <input 
                      className="w-full bg-white/50 rounded-xl border-primary p-3 focus:ring-2 focus:ring-primary outline-none transition-shadow" 
                      placeholder="Tulis emosi spesifikmu..." 
                      type="text" 
                      value={customEmotionInput}
                      onChange={(e) => setCustomEmotionInput(e.target.value)}
                      onKeyDown={handleAddCustomEmotion}
                      autoFocus
                    />
                  </div>
                )}
                
                <div className="pt-6 border-t border-white/40">
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-label-md text-[14px] font-semibold text-on-surface">Seberapa kuat intensitasnya?</span>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center justify-center gap-2">
                        <span className="font-headline-md text-on-surface font-extrabold transition-all duration-300 origin-center" style={{ fontSize: '24px', transform: `scale(${1 + (intensity - 5) * 0.1})` }}>
                          {intensity}
                        </span>
                        <span className="transition-all duration-300 inline-block origin-center" style={{ fontSize: '40px', transform: `scale(${1 + (intensity - 5) * 0.1})`, opacity: 0.5 + (intensity * 0.05), filter: `drop-shadow(0 0 ${intensity * 3}px rgba(239, 68, 68, ${intensity * 0.08}))` }}>
                          🔥
                        </span>
                      </div>
                    </div>
                  </div>
                  <input 
                    className="w-full accent-primary h-2 bg-primary/10 rounded-full appearance-none cursor-pointer" 
                    max="10" min="1" 
                    type="range" 
                    value={intensity}
                    onChange={(e) => setIntensity(Number(e.target.value))}
                  />
                  <div className="flex justify-between mt-3 font-label-sm text-[12px] font-semibold text-outline uppercase tracking-wider">
                    <span>Tipis</span>
                    <span>Luar Biasa</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center mt-4">
                <button className="text-on-surface-variant font-label-md text-[14px] font-semibold flex items-center gap-2 px-6 py-3 hover:bg-white/20 rounded-full transition-all" onClick={() => prevStep(2)}>
                  <span className="material-symbols-outlined">west</span> Kembali
                </button>
                <button className="bg-primary text-on-primary font-label-md text-[14px] font-semibold px-12 py-5 rounded-full btn-premium" onClick={() => nextStep(4)}>
                  Satu Langkah Lagi
                </button>
              </div>
            </div>

            {/* Step 4: Physical Body */}
            <div className={`step-transition flex flex-col gap-lg absolute w-full ${currentStep === 4 ? 'step-visible' : 'step-hidden'}`}>
              <div className="flex items-start gap-md">
                <div className="w-20 h-20 rounded-3xl icon-glass text-tertiary flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-[40px]">accessibility_new</span>
                </div>
                <div>
                  <h2 className="text-[32px] md:text-[48px] font-bold text-gradient mb-4 leading-tight tracking-tight">Bagaimana tubuhmu bereaksi?</h2>
                  <p className="font-body-lg text-[20px] text-on-surface-variant leading-relaxed">Emosi sering bermanifestasi secara fisik. Dimana kamu merasakannya?</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="group flex items-center p-5 glass-card-premium rounded-2xl cursor-pointer hover:bg-white/60 transition-all">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center mr-4 group-has-[:checked]:bg-primary group-has-[:checked]:text-white transition-all shadow-sm">
                    <span className="material-symbols-outlined text-xl">monitor_heart</span>
                  </div>
                  <span className="font-body-md text-[16px] text-on-surface flex-grow">Jantung berdebar</span>
                  <input className="hidden" type="checkbox" />
                </label>
                <label className="group flex items-center p-5 glass-card-premium rounded-2xl cursor-pointer hover:bg-white/60 transition-all">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center mr-4 group-has-[:checked]:bg-primary group-has-[:checked]:text-white transition-all shadow-sm">
                    <span className="material-symbols-outlined text-xl">air</span>
                  </div>
                  <span className="font-body-md text-[16px] text-on-surface flex-grow">Napas terasa pendek</span>
                  <input className="hidden" type="checkbox" />
                </label>
                <label className="group flex items-center p-5 glass-card-premium rounded-2xl cursor-pointer hover:bg-white/60 transition-all">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center mr-4 group-has-[:checked]:bg-primary group-has-[:checked]:text-white transition-all shadow-sm">
                    <span className="material-symbols-outlined text-xl">self_improvement</span>
                  </div>
                  <span className="font-body-md text-[16px] text-on-surface flex-grow">Otot bahu tegang</span>
                  <input className="hidden" type="checkbox" />
                </label>
                
                {customBodies.map((cb, idx) => (
                  <label key={idx} className="group flex items-center p-5 glass-card-premium rounded-2xl cursor-pointer hover:bg-white/60 transition-all">
                    <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center mr-4 shadow-sm">
                      <span className="material-symbols-outlined text-xl">vital_signs</span>
                    </div>
                    <span className="font-body-md text-[16px] text-on-surface flex-grow">{cb}</span>
                    <input className="hidden" type="checkbox" defaultChecked />
                  </label>
                ))}

                <div className="flex items-center gap-3">
                  <button className="w-full flex items-center p-5 bg-white/20 border-2 border-dashed border-white/60 rounded-2xl hover:bg-white/40 transition-all group" onClick={() => setShowCustomBody(true)}>
                    <span className="material-symbols-outlined text-outline mr-3 group-hover:text-primary">add_circle</span>
                    <span className="font-label-md text-[14px] font-semibold text-outline group-hover:text-primary">Lainnya...</span>
                  </button>
                </div>
              </div>
              
              {showCustomBody && (
                <div>
                  <input 
                    className="w-full bg-white/50 rounded-xl border-primary p-4 focus:ring-2 focus:ring-primary shadow-inner outline-none transition-shadow" 
                    placeholder="Apa yang kamu rasakan secara fisik?" 
                    type="text" 
                    value={customBodyInput}
                    onChange={(e) => setCustomBodyInput(e.target.value)}
                    onKeyDown={handleAddCustomBody}
                    autoFocus
                  />
                </div>
              )}
              
              <div className="flex justify-between items-center mt-10">
                <button className="text-on-surface-variant font-label-md text-[14px] font-semibold flex items-center gap-2 px-6 py-3 hover:bg-white/20 rounded-full transition-all" onClick={() => prevStep(3)}>
                  <span className="material-symbols-outlined">west</span> Kembali
                </button>
                <button className="bg-gradient-to-r from-primary to-primary-container text-on-primary font-headline-md text-[24px] font-semibold px-12 py-6 rounded-full btn-premium flex items-center gap-3 shadow-2xl shadow-primary/40" onClick={startAnalysis}>
                  <span className="material-symbols-outlined text-2xl animate-pulse">auto_awesome</span>
                  Minta Analisis AI
                </button>
              </div>
            </div>

            {/* Step 5: Loading State */}
            <div className={`step-transition flex flex-col items-center justify-center min-h-[400px] text-center absolute w-full ${currentStep === 5 ? 'step-visible' : 'step-hidden'}`}>
              <div className="relative w-32 h-32 mb-lg">
                <div className="absolute inset-0 border-8 border-primary/10 rounded-full"></div>
                <div className="absolute inset-0 border-8 border-primary rounded-full border-t-transparent animate-spin"></div>
                <div className="absolute inset-4 border-8 border-secondary-container rounded-full border-b-transparent animate-[spin_3s_linear_infinite_reverse] opacity-60"></div>
                <span className="absolute inset-0 flex items-center justify-center material-symbols-outlined text-4xl text-primary animate-pulse">psychology</span>
              </div>
              <h2 className="text-[48px] font-bold text-gradient mb-4">Menenangkan Pikiran...</h2>
              <p className="font-body-lg text-[20px] text-on-surface-variant max-w-md">AI kami sedang memahami nuansa perasaanmu untuk memberikan insight yang paling empatik.</p>
            </div>

            {/* Step 6: Results */}
            <div className={`step-transition flex flex-col gap-lg absolute w-full ${currentStep === 6 ? 'step-visible' : 'step-hidden'}`}>
              <div className="text-center lg:text-left mb-md">
                <h2 className="text-[64px] font-bold tracking-tighter text-gradient mb-2">Insight Untukmu</h2>
                <p className="font-body-lg text-[20px] text-on-surface-variant">Ruang amanmu sudah membuahkan hasil. Ini perspektif baru untukmu.</p>
              </div>
              <div className="grid grid-cols-1 gap-md">
                <div className="glass-card-premium rounded-3xl p-lg border-l-[12px] border-l-secondary relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <span className="material-symbols-outlined text-8xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  </div>
                  <div className="flex items-center gap-3 text-secondary mb-4">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                    <span className="font-label-md text-[14px] font-semibold uppercase tracking-widest">Validasi Emosi</span>
                  </div>
                  <p className="font-body-lg text-[20px] text-on-surface leading-relaxed">
                    Kamu sedang merasakan <strong className="text-secondary">Kecemasan ({intensity}/10)</strong> yang cukup intens hari ini. Tubuhmu merespons dengan <em>jantung berdebar</em> sebagai bentuk proteksi alami. Ingat, perasaan ini bersifat sementara, bukan permanen.
                  </p>
                </div>
                <div className="bg-primary/5 border border-primary/20 backdrop-blur-3xl rounded-3xl p-lg shadow-inner">
                  <div className="flex items-center gap-3 text-primary mb-4">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>lightbulb</span>
                    <span className="font-label-md text-[14px] font-semibold uppercase tracking-widest">Perspektif AI</span>
                  </div>
                  <p className="font-body-lg text-[20px] text-on-surface leading-relaxed italic">
                    "Seringkali kita merasa tertinggal karena kita membandingkan 'behind-the-scenes' kita dengan 'highlight reel' orang lain. Hari ini, kamu sudah menang hanya dengan berani mengakui perasaan ini."
                  </p>
                </div>
                <div className="glass-card-premium rounded-3xl p-lg">
                  <div className="flex items-center gap-3 text-tertiary mb-6">
                    <span className="material-symbols-outlined">self_improvement</span>
                    <span className="font-label-md text-[14px] font-semibold uppercase tracking-widest">Langkah Kecil</span>
                  </div>
                  <div className="flex flex-col gap-4">
                    <div className="flex gap-4 items-start bg-white/40 p-4 rounded-2xl">
                      <input className="mt-1 w-6 h-6 rounded-full text-tertiary focus:ring-tertiary border-white/60 accent-tertiary" type="checkbox" />
                      <span className="font-body-md text-[16px] text-on-surface"><strong>Teknik Grounding 5-4-3-2-1:</strong> Sebutkan 5 benda yang kamu lihat sekarang untuk kembali ke masa kini.</span>
                    </div>
                    <div className="flex gap-4 items-start bg-white/40 p-4 rounded-2xl">
                      <input className="mt-1 w-6 h-6 rounded-full text-tertiary focus:ring-tertiary border-white/60 accent-tertiary" type="checkbox" />
                      <span className="font-body-md text-[16px] text-on-surface">Minum air putih dengan suhu ruangan secara perlahan.</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Link href="/dashboard" className="flex-1 bg-surface-container-high text-on-surface font-label-md text-[14px] font-semibold py-6 rounded-2xl hover:bg-surface-variant transition-all flex items-center justify-center gap-3 border border-white/40 btn-premium">
                  <span className="material-symbols-outlined">save</span> Simpan ke Jurnal
                </Link>
                <Link href="/konseling" className="flex-1 bg-primary text-on-primary font-label-md text-[14px] font-semibold py-6 rounded-2xl btn-premium flex items-center justify-center gap-3 shadow-xl shadow-primary/20">
                  <span className="material-symbols-outlined">psychiatry</span> Konsul Ahli
                </Link>
              </div>
            </div>

          </div>

          {/* Context Sidebar (Right/Supporting Info) */}
          <aside className="hidden lg:flex lg:col-span-4 flex-col gap-md sticky top-[140px]">
            <div className="glass-card-premium rounded-3xl p-md">
              <h4 className="font-label-md text-[14px] font-semibold text-primary mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">tips_and_updates</span>
                Tips Jurnal
              </h4>
              <p className="text-label-md text-[14px] font-semibold text-on-surface-variant leading-relaxed italic">
                "Jangan khawatir tentang tata bahasa atau ejaan. Ini adalah percakapan dengan dirimu sendiri."
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-secondary-container/30 to-primary-container/30 rounded-3xl p-md border border-white/40 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-white/60 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-sm">security</span>
                </div>
                <span className="font-label-sm text-[12px] font-semibold text-outline uppercase tracking-wider">Aman & Privat</span>
              </div>
              <p className="text-label-sm text-[12px] font-semibold text-on-surface-variant">
                Enkripsi end-to-end memastikan hanya kamu yang bisa membaca entri jurnal ini.
              </p>
            </div>
            
            <div className="relative group overflow-hidden rounded-3xl aspect-square flex flex-col justify-end">
              <img alt="Serene environment" className="absolute inset-0 object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkqG8VBX_KB13woW7Aap4NTUaHi-QEVtax_KxcJ5kNLqCcEm3HxhePLEtxQ-g3d1pmUOiv4c2mASKbZ2ImW9KorlQP_t8rR_JG-YfoxBjBVBLChdd3NBYsmfH6lpPLBApe0GQaPKq1j9Sx1Q8gFoTTnqfLnA2M-p_T-enQs2mD4vY-t4yRb_S8wJlEW6otBDvbot4eq8tLVZ5eV7snduYOeGoK-9tmdgyh5iOM8TEdhZ06rJVjfsyCeoyAVlhhIv82dMCtoua0C_f0" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-primary/40 to-transparent opacity-80"></div>
              <div className="relative z-10 p-6 w-full">
                <span className="material-symbols-outlined text-white/40 text-4xl mb-2 block">format_quote</span>
                <p className={`text-white font-body-md text-[16px] italic mb-4 transition-opacity duration-300 ${fadeQuote ? 'opacity-100' : 'opacity-0'}`}>
                  "{quote.text}"
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[12px] text-white">person</span>
                  </div>
                  <p className={`text-white/80 font-label-sm text-[12px] font-semibold uppercase tracking-wider transition-opacity duration-300 ${fadeQuote ? 'opacity-100' : 'opacity-0'}`}>
                    {quote.author}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <style dangerouslySetInnerHTML={{__html: `
        .premium-bg {
            background-color: #fbf9f2;
            position: relative;
        }

        .orb {
            position: absolute;
            border-radius: 100%;
            filter: blur(100px);
            z-index: 0;
            opacity: 0.6;
            animation: float 20s infinite alternate ease-in-out;
            pointer-events: none;
        }

        @keyframes float {
            0% { transform: translate(0, 0) scale(1); }
            100% { transform: translate(10%, 10%) scale(1.1); }
        }

        .orb-1 { width: 600px; height: 600px; background: #e8ddff; top: -100px; right: -100px; }
        .orb-2 { width: 500px; height: 500px; background: #d2ebb6; bottom: -100px; left: -100px; animation-delay: -5s; }
        .orb-3 { width: 400px; height: 400px; background: #ffdcbe; top: 40%; left: 30%; animation-delay: -10s; }

        .glass-card-premium {
            background: rgba(255, 255, 255, 0.4);
            backdrop-filter: blur(50px);
            -webkit-backdrop-filter: blur(50px);
            border: 1px solid rgba(255, 255, 255, 0.6);
            box-shadow: 
                0 25px 50px -12px rgba(0, 0, 0, 0.08),
                inset 0 0 0 1px rgba(255, 255, 255, 0.5);
        }

        .glow-border {
            position: relative;
        }
        .glow-border::after {
            content: '';
            position: absolute;
            inset: -2px;
            border-radius: 2.1rem;
            background: linear-gradient(45deg, #674bb533, #50653b33, #86531833);
            z-index: -1;
            opacity: 0.5;
        }

        .step-transition {
            transition: all 0.6s cubic-bezier(0.23, 1, 0.32, 1);
        }
        .step-hidden {
            opacity: 0;
            transform: scale(0.95) translateY(30px);
            pointer-events: none;
            visibility: hidden;
        }
        .step-visible {
            opacity: 1;
            transform: scale(1) translateY(0);
            visibility: visible;
        }

        .dual-track-progress {
            background: rgba(103, 75, 181, 0.05);
            box-shadow: inset 0 2px 4px rgba(0,0,0,0.02);
        }
        .progress-glow-indicator {
            box-shadow: 0 0 20px 2px rgba(167, 139, 250, 0.6);
        }

        .icon-glass {
            background: rgba(255, 255, 255, 0.6);
            backdrop-filter: blur(10px);
            box-shadow: 0 8px 16px rgba(103, 75, 181, 0.1);
        }

        .btn-premium {
            transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .btn-premium:hover {
            transform: translateY(-4px) scale(1.02);
            box-shadow: 0 15px 30px -5px rgba(103, 75, 181, 0.3);
        }

        .text-gradient {
            background: linear-gradient(to bottom right, #1b1c18, #494552);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
    
        @keyframes emoji-float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
        }
        .emoji-float { animation: emoji-float 3s ease-in-out infinite; }
        .emotion-chip:hover .emoji-float { transform: scale(1.2); }
      `}} />
    </div>
  );
}
