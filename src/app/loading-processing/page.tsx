"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LoadingProcessing() {
  const router = useRouter();

  useEffect(() => {
    // Simulate loading process then redirect to success page
    const timer = setTimeout(() => {
      router.push("/payment-success");
    }, 4000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="bg-[#fbf9f2] text-[#1b1c18] font-body-md min-h-screen flex flex-col antialiased" style={{
      background: 'linear-gradient(135deg, #fbf9f2 0%, #e8ddff 50%, #d2ebb6 100%)',
      backgroundSize: '200% 200%',
      animation: 'gradientShift 10s ease infinite'
    }}>
      <main className="flex-grow flex items-center justify-center p-container-margin w-full max-w-7xl mx-auto relative overflow-hidden">
        {/* Ambient Decorative Elements */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary-fixed rounded-full mix-blend-multiply filter blur-[100px] opacity-40 animate-[float_6s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondary-fixed rounded-full mix-blend-multiply filter blur-[80px] opacity-40 animate-[float_6s_ease-in-out_infinite]" style={{ animationDelay: '2s' }}></div>
        
        {/* Processing Container */}
        <div className="relative z-10 max-w-lg w-full bg-white/40 backdrop-blur-xl border border-white/20 rounded-xl p-lg flex flex-col items-center text-center shadow-[0_8px_32px_rgba(103,75,181,0.05)]">
          
          {/* Rhythmic Animation (Soft Glowing Orb) */}
          <div className="relative w-32 h-32 mb-lg flex items-center justify-center">
            {/* Outer Glow */}
            <div className="absolute inset-0 bg-primary rounded-full filter blur-xl opacity-20 animate-[breath_4s_ease-in-out_infinite]"></div>
            {/* Middle Layer */}
            <div className="absolute inset-4 bg-primary-container rounded-full opacity-50 animate-[breath_4s_ease-in-out_infinite]" style={{ animationDelay: '-1s' }}></div>
            {/* Core */}
            <div className="absolute inset-8 bg-inverse-primary rounded-full shadow-lg flex items-center justify-center z-10 animate-[breath_4s_ease-in-out_infinite]" style={{ animationDelay: '-2s' }}>
              <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
            </div>
          </div>
          
          {/* Typography */}
          <h1 className="text-[32px] md:text-[40px] font-bold text-primary mb-sm leading-tight">
            Mohon Tunggu Sebentar...
          </h1>
          <p className="text-[18px] text-on-surface-variant max-w-md mx-auto leading-relaxed">
            Kami sedang mengamankan slot konsultasi Anda. Proses ini biasanya memakan waktu kurang dari satu menit.
          </p>
          
          {/* Loading Progress Indicator (Minimalist) */}
          <div className="w-full max-w-xs mt-lg h-1 bg-surface-container-high rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full w-1/3 animate-[pulse_2s_cubic-bezier(0.4,0,0.6,1)_infinite]"></div>
          </div>
        </div>
      </main>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
        @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }
        @keyframes breath {
            0%, 100% { transform: scale(1); opacity: 0.6; }
            50% { transform: scale(1.2); opacity: 1; }
        }
      `}} />
    </div>
  );
}
