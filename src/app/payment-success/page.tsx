"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function PaymentSuccess() {
  const router = useRouter();

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-sans antialiased overflow-x-hidden">
      {/* Main Content Canvas */}
      <main className="flex-grow flex flex-col items-center justify-center p-container-margin md:p-lg max-w-2xl mx-auto w-full relative z-10 min-h-screen">
        {/* Decorative Background Blur */}
        <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <div className="w-96 h-96 bg-primary-container/20 rounded-full blur-3xl absolute top-0 left-0 transform -translate-x-1/2 -translate-y-1/2"></div>
          <div className="w-96 h-96 bg-secondary-container/20 rounded-full blur-3xl absolute bottom-0 right-0 transform translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="relative z-10 w-full flex flex-col items-center">
          {/* Success Animation / Icon */}
          <div className="mb-lg relative flex items-center justify-center w-32 h-32 mt-md">
            <div className="absolute inset-0 bg-secondary-container rounded-full pulse-ring opacity-50"></div>
            <div className="relative bg-secondary-fixed w-24 h-24 rounded-full flex items-center justify-center shadow-[0_8px_30px_rgba(80,101,59,0.1)]">
              <span className="material-symbols-outlined text-[48px] text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                check_circle
              </span>
            </div>
          </div>
          
          {/* Headers */}
          <div className="text-center mb-md space-y-sm">
            <h1 className="text-headline-lg-mobile md:text-[32px] font-bold text-primary">
              Pembayaran Berhasil!
            </h1>
            <p className="text-[16px] font-body-md text-on-surface-variant max-w-md mx-auto">
              Sesi konsultasi Anda dengan Kak Nabilah telah dijadwalkan. Kami telah mengirimkan detail konfirmasi ke email Anda.
            </p>
          </div>
          
          {/* Receipt Card (Glassmorphism/Soft UI) */}
          <div className="w-full bg-surface-container-lowest border border-surface-container-high rounded-[24px] p-md mb-lg shadow-[0_8px_40px_rgba(103,75,181,0.04)] relative overflow-hidden">
            {/* Subtle top accent */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-container to-secondary-container"></div>
            <h2 className="text-[14px] font-semibold text-on-surface-variant mb-sm uppercase tracking-wider">Detail Transaksi</h2>
            <div className="space-y-sm">
              {/* Row 1 */}
              <div className="flex justify-between items-center py-base border-b border-surface-variant">
                <span className="text-[16px] text-on-surface-variant">ID Transaksi</span>
                <span className="text-[16px] text-on-surface font-medium">TRX-98274AB</span>
              </div>
              {/* Row 2 */}
              <div className="flex justify-between items-center py-base border-b border-surface-variant">
                <span className="text-[16px] text-on-surface-variant">Tanggal</span>
                <span className="text-[16px] text-on-surface font-medium">24 Okt 2023, 14:30 WIB</span>
              </div>
              {/* Row 3 */}
              <div className="flex justify-between items-center py-base border-b border-surface-variant">
                <span className="text-[16px] text-on-surface-variant">Metode Pembayaran</span>
                <div className="flex items-center gap-xs">
                  <span className="material-symbols-outlined text-outline text-[18px]">account_balance_wallet</span>
                  <span className="text-[16px] text-on-surface font-medium">GoPay</span>
                </div>
              </div>
              {/* Row 4 */}
              <div className="flex justify-between items-center pt-base mt-base">
                <span className="text-[16px] text-on-surface-variant">Total Bayar</span>
                <span className="text-[24px] font-semibold text-primary">Rp 150.000</span>
              </div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="w-full space-y-sm flex flex-col items-center mb-xl">
            {/* Primary Action */}
            <Link href="/dashboard" className="w-full sm:w-auto min-w-[200px] bg-gradient-to-r from-primary to-surface-tint text-on-primary rounded-full py-3 px-6 text-[14px] font-semibold shadow-[0_4px_14px_rgba(103,75,181,0.25)] hover:shadow-[0_6px_20px_rgba(103,75,181,0.3)] hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-xs">
              <span>Ke Dashboard Saya</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
            {/* Secondary Action */}
            <button className="w-full sm:w-auto min-w-[200px] bg-surface-container text-primary rounded-full py-3 px-6 text-[14px] font-semibold hover:bg-surface-container-high transition-colors duration-200 flex items-center justify-center gap-xs">
              <span className="material-symbols-outlined text-[18px]">download</span>
              <span>Download Bukti Bayar</span>
            </button>
          </div>
        </div>
      </main>

      <style dangerouslySetInnerHTML={{__html: `
        .pulse-ring {
            animation: pulse-ring 2s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
        }
        @keyframes pulse-ring {
            0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(210, 235, 182, 0.7); }
            70% { transform: scale(1); box-shadow: 0 0 0 20px rgba(210, 235, 182, 0); }
            100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(210, 235, 182, 0); }
        }
      `}} />
    </div>
  );
}
