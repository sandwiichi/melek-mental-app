"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function TransactionFailed() {
  const router = useRouter();

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-body-md antialiased selection:bg-primary-container selection:text-on-primary-container">
      <main className="flex-grow flex items-center justify-center p-container-margin relative overflow-hidden">
        {/* Ambient Background Effects */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-error-container/30 rounded-full mix-blend-multiply filter blur-[100px] opacity-70"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-surface-container-high/50 rounded-full mix-blend-multiply filter blur-[100px] opacity-70"></div>
        </div>

        <div className="relative z-10 w-full max-w-md mx-auto flex flex-col items-center text-center space-y-lg animate-in fade-in zoom-in duration-500">
          {/* Graphic Element */}
          <div className="w-32 h-32 bg-error-container rounded-full flex items-center justify-center shadow-[0_10px_40px_rgba(255,218,214,0.5)] mb-4 animate-[softPulse_3s_ease-in-out_infinite]">
            <span aria-hidden="true" className="material-symbols-outlined text-error text-[64px]">error_outline</span>
          </div>

          {/* Header Text */}
          <div className="space-y-sm">
            <h1 className="text-headline-lg-mobile md:text-headline-lg font-headline-lg-mobile md:font-headline-lg text-on-surface">Maaf, Terjadi Kendala</h1>
            <p className="text-body-lg font-body-lg text-on-surface-variant max-w-[300px] mx-auto">
              Pembayaran Anda tidak dapat diproses saat ini. Jangan khawatir, saldo Anda tidak terpotong.
            </p>
          </div>

          {/* Error Details Card */}
          <div className="w-full bg-surface-container-lowest border border-error-container rounded-lg p-md shadow-[0_8px_30px_rgba(255,218,214,0.2)] text-left backdrop-blur-sm">
            <div className="flex items-start space-x-sm">
              <span aria-hidden="true" className="material-symbols-outlined text-error mt-1">info</span>
              <div>
                <h3 className="text-label-md font-label-md text-on-surface mb-xs">Alasan Kegagalan:</h3>
                <p className="text-body-md font-body-md text-on-surface-variant">Batas waktu pembayaran habis</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="w-full space-y-sm mt-md">
            <button 
              onClick={() => router.back()} 
              className="w-full py-4 bg-primary text-on-primary rounded-full text-label-md font-label-md shadow-[0_4px_20px_rgba(103,75,181,0.2)] hover:bg-on-primary-fixed-variant hover:shadow-[0_6px_25px_rgba(103,75,181,0.3)] transition-all duration-300 transform hover:-translate-y-1 active:scale-95 flex justify-center items-center group"
            >
              <span className="material-symbols-outlined mr-2 group-hover:rotate-180 transition-transform duration-500">refresh</span>
              Coba Lagi
            </button>
            <button className="w-full py-4 bg-transparent text-primary rounded-full text-label-md font-label-md hover:bg-primary-container/20 transition-colors duration-300 flex justify-center items-center">
              <span className="material-symbols-outlined mr-2">support_agent</span>
              Hubungi Bantuan
            </button>
          </div>

          {/* Safe Return Link */}
          <Link href="/dashboard" className="inline-block mt-lg text-label-sm font-label-sm text-outline hover:text-on-surface transition-colors">
            Kembali ke Beranda
          </Link>
        </div>
      </main>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes softPulse {
            0% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.05); opacity: 0.8; }
            100% { transform: scale(1); opacity: 1; }
        }
      `}} />
    </div>
  );
}
