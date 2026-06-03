"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Checkout() {
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState("qris");
  const [timeLeft, setTimeLeft] = useState(14 * 60 + 59); // 14:59
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      router.push("/loading-processing"); // loading processing will redirect to payment-success
    }, 1500);
  };

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col pt-16">
      {/* TopAppBar */}
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-gutter h-16 bg-surface dark:bg-inverse-surface shadow-sm">
        <div className="flex items-center gap-sm">
          <button 
            className="p-2 rounded-full hover:bg-surface-container-high transition-colors scale-95 active:scale-90 transition-transform" 
            onClick={() => router.back()}
          >
            <span className="material-symbols-outlined text-primary dark:text-inverse-primary" style={{ fontVariationSettings: "'FILL' 1" }}>arrow_back</span>
          </button>
          <span className="font-headline-md text-headline-md text-primary dark:text-inverse-primary">Checkout</span>
        </div>
        
        <div className="hidden md:flex items-center justify-center absolute left-1/2 transform -translate-x-1/2">
          <div className="bg-error-container text-on-error-container px-4 py-2 rounded-full flex items-center gap-2">
            <span className="material-symbols-outlined">timer</span>
            <span className="font-label-md text-[14px] font-semibold">Selesaikan pembayaran dalam <span className="font-mono">{formatTime(timeLeft)}</span></span>
          </div>
        </div>
        
        <div className="flex items-center gap-sm">
          <button className="p-2 rounded-full hover:bg-surface-container-high transition-colors scale-95 active:scale-90 transition-transform">
            <span className="material-symbols-outlined text-on-surface-variant dark:text-surface-variant">help</span>
          </button>
          <span className="font-label-md text-[14px] font-semibold text-on-surface-variant dark:text-surface-variant md:hidden font-mono">{formatTime(timeLeft)}</span>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow w-full max-w-[1200px] mx-auto px-container-margin py-lg md:py-xl grid grid-cols-1 md:grid-cols-12 gap-lg relative">
        {/* Mobile Countdown (Visible only on mobile) */}
        <div className="md:hidden col-span-1 mb-md">
          <div className="bg-error-container text-on-error-container px-4 py-3 rounded-full flex items-center justify-center gap-2 shadow-sm">
            <span className="material-symbols-outlined text-on-error-container">timer</span>
            <span className="font-label-md text-[14px] font-semibold text-on-error-container">Selesaikan pembayaran dalam <span className="font-mono">{formatTime(timeLeft)}</span></span>
          </div>
        </div>

        {/* Left Column: Order Summary */}
        <section className="md:col-span-7 flex flex-col gap-md">
          <h2 className="text-[28px] md:text-[32px] font-bold text-on-background">Ringkasan Pesanan</h2>
          
          <div className="bg-white/70 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_0_rgba(103,75,181,0.05)] rounded-2xl p-md flex flex-col gap-md">
            {/* Psychologist Info */}
            <div className="flex items-center gap-md">
              <img alt="Portrait of Kak Nabilah" className="w-[80px] h-[80px] rounded-full object-cover border-2 border-primary-fixed" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_p8VIjHrRbO2sHKogDZ8V5xHfCGbIAaqDrRHHBMhmIkAEAcS9K805JdHDaoP1BgdVHuKBeD1_7dz7Ik5GKlGt3aWRobxyNekiqep9QrgfuKCiXjv0AkUzzf38zYDHEF7x-pIZ687bIGs9XnTexfFc61dHzuVvbX8WbJJW1BLQbPFaJvWntoVtcQT_sKDVu3LtOcs0brfTlsyUdLBhVY6_gtwMcrW2EIllqatba7OIq_5TQy63YjrraghYpbj-OyKpro1ddFHbN5TC" />
              <div>
                <h3 className="font-headline-md text-[24px] font-semibold text-on-surface">Kak Nabilah, S.Psi., Psikolog</h3>
                <p className="font-body-md text-[16px] text-on-surface-variant">Psikolog Klinis Dewasa</p>
              </div>
            </div>
            
            <hr className="border-outline-variant opacity-50" />
            
            {/* Session Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
              <div className="flex items-start gap-sm">
                <span className="material-symbols-outlined text-primary mt-1">calendar_month</span>
                <div>
                  <p className="font-label-sm text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider">Tanggal</p>
                  <p className="font-label-md text-[14px] font-semibold text-on-surface">Selasa, 2 Juni 2026</p>
                </div>
              </div>
              <div className="flex items-start gap-sm">
                <span className="material-symbols-outlined text-primary mt-1">schedule</span>
                <div>
                  <p className="font-label-sm text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider">Waktu</p>
                  <p className="font-label-md text-[14px] font-semibold text-on-surface">14:00 WIB / 16:00 JST</p>
                </div>
              </div>
              <div className="flex items-start gap-sm sm:col-span-2">
                <span className="material-symbols-outlined text-primary mt-1">videocam</span>
                <div>
                  <p className="font-label-sm text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider">Sesi</p>
                  <p className="font-label-md text-[14px] font-semibold text-on-surface">Video Call Konseling (60 Menit)</p>
                </div>
              </div>
            </div>
            
            <hr className="border-outline-variant opacity-50" />
            
            {/* Promo Code */}
            <div>
              <label className="block font-label-sm text-[12px] font-semibold text-on-surface-variant mb-xs" htmlFor="promo-code">Punya Kode Promo?</label>
              <div className="flex gap-sm">
                <input className="flex-grow bg-surface-container-low border-none rounded-lg px-4 py-3 font-body-md text-[16px] focus:ring-2 focus:ring-primary focus:outline-none transition-shadow outline-none" id="promo-code" placeholder="Masukkan kode promo" type="text" />
                <button className="bg-primary-container text-on-primary-container px-6 py-3 rounded-lg font-label-md text-[14px] font-semibold hover:bg-primary-fixed transition-colors">Terapkan</button>
              </div>
            </div>
            
            <hr className="border-outline-variant opacity-50" />
            
            {/* Price Breakdown */}
            <div className="flex flex-col gap-sm">
              <div className="flex justify-between items-center">
                <span className="font-body-md text-[16px] text-on-surface-variant">Subtotal</span>
                <span className="font-body-md text-[16px] text-on-surface">Rp 150.000</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-body-md text-[16px] text-on-surface-variant">Biaya Admin</span>
                <span className="font-body-md text-[16px] text-on-surface">Rp 2.500</span>
              </div>
              <div className="flex justify-between items-center pt-sm border-t border-outline-variant border-dashed">
                <span className="font-headline-md text-[24px] font-semibold text-on-surface">Total Pembayaran</span>
                <span className="font-headline-md text-[24px] font-semibold text-primary">Rp 152.500</span>
              </div>
            </div>
          </div>
        </section>

        {/* Right Column: Payment Methods & Action */}
        <section className="md:col-span-5 flex flex-col gap-md">
          <h2 className="text-[28px] md:text-[32px] font-bold text-on-background">Metode Pembayaran</h2>
          <div className="flex flex-col gap-sm">
            {/* QRIS */}
            <label className={`border-2 rounded-2xl p-4 cursor-pointer transition-colors flex items-center justify-between ${paymentMethod === 'qris' ? 'border-secondary-container bg-surface-container-low' : 'border-outline-variant hover:bg-surface-container'}`}>
              <div className="flex items-center gap-sm">
                <div className="w-10 h-10 bg-primary-container rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-on-primary-container">qr_code_scanner</span>
                </div>
                <span className="font-label-md text-[14px] font-semibold text-on-surface">QRIS</span>
              </div>
              <input 
                checked={paymentMethod === 'qris'} 
                onChange={() => setPaymentMethod('qris')} 
                className="text-primary focus:ring-primary w-5 h-5 accent-primary cursor-pointer" 
                name="payment" 
                type="radio" 
                value="qris" 
              />
            </label>
            
            {/* E-Wallet */}
            <label className={`border-2 rounded-2xl p-4 cursor-pointer transition-colors flex items-center justify-between ${paymentMethod === 'ewallet' ? 'border-secondary-container bg-surface-container-low' : 'border-outline-variant hover:bg-surface-container'}`}>
              <div className="flex items-center gap-sm">
                <div className="w-10 h-10 bg-secondary-container rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-on-secondary-container">account_balance_wallet</span>
                </div>
                <div>
                  <span className="block font-label-md text-[14px] font-semibold text-on-surface">E-Wallet</span>
                  <span className="block font-label-sm text-[12px] font-semibold text-on-surface-variant">GoPay, ShopeePay, OVO</span>
                </div>
              </div>
              <input 
                checked={paymentMethod === 'ewallet'} 
                onChange={() => setPaymentMethod('ewallet')} 
                className="text-primary focus:ring-primary w-5 h-5 accent-primary cursor-pointer" 
                name="payment" 
                type="radio" 
                value="ewallet" 
              />
            </label>
            
            {/* Virtual Account */}
            <label className={`border-2 rounded-2xl p-4 cursor-pointer transition-colors flex items-center justify-between ${paymentMethod === 'va' ? 'border-secondary-container bg-surface-container-low' : 'border-outline-variant hover:bg-surface-container'}`}>
              <div className="flex items-center gap-sm">
                <div className="w-10 h-10 bg-tertiary-container rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-on-tertiary-container">account_balance</span>
                </div>
                <div>
                  <span className="block font-label-md text-[14px] font-semibold text-on-surface">Virtual Account</span>
                  <span className="block font-label-sm text-[12px] font-semibold text-on-surface-variant">BCA, Mandiri</span>
                </div>
              </div>
              <input 
                checked={paymentMethod === 'va'} 
                onChange={() => setPaymentMethod('va')} 
                className="text-primary focus:ring-primary w-5 h-5 accent-primary cursor-pointer" 
                name="payment" 
                type="radio" 
                value="va" 
              />
            </label>
            
            {/* Credit Card */}
            <label className={`border-2 rounded-2xl p-4 cursor-pointer transition-colors flex items-center justify-between ${paymentMethod === 'cc' ? 'border-secondary-container bg-surface-container-low' : 'border-outline-variant hover:bg-surface-container'}`}>
              <div className="flex items-center gap-sm">
                <div className="w-10 h-10 bg-surface-variant rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-on-surface-variant">credit_card</span>
                </div>
                <span className="font-label-md text-[14px] font-semibold text-on-surface">Kartu Kredit / Debit</span>
              </div>
              <input 
                checked={paymentMethod === 'cc'} 
                onChange={() => setPaymentMethod('cc')} 
                className="text-primary focus:ring-primary w-5 h-5 accent-primary cursor-pointer" 
                name="payment" 
                type="radio" 
                value="cc" 
              />
            </label>
          </div>
          
          {/* Sticky Bottom Action Area */}
          <div className="mt-auto pt-lg sticky bottom-0 bg-background/80 backdrop-blur-md pb-md -mx-container-margin px-container-margin md:mx-0 md:px-0 md:bg-transparent md:backdrop-blur-none z-10">
            <div className="flex items-center justify-center gap-2 mb-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
              <span className="font-label-sm text-[12px] font-semibold">Pembayaran 100% aman</span>
            </div>
            <button 
              className="w-full bg-gradient-to-r from-primary to-[#a78bfa] text-on-primary font-headline-md text-[24px] font-semibold py-4 rounded-full shadow-[0_8px_32px_rgba(103,75,181,0.2)] hover:shadow-[0_12px_40px_rgba(103,75,181,0.3)] transition-all transform hover:-translate-y-1 active:translate-y-0 flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none" 
              onClick={handlePay}
              disabled={isProcessing}
            >
              {isProcessing ? (
                <>
                  <span className="material-symbols-outlined animate-spin">progress_activity</span>
                  Memproses...
                </>
              ) : (
                "Bayar Rp 152.500 Sekarang"
              )}
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-md px-gutter flex flex-col md:flex-row justify-between items-center gap-sm bg-surface-container-low dark:bg-surface-dim mt-auto border-t border-outline-variant/20">
        <span className="font-label-md text-[14px] font-semibold text-on-surface">© 2024 Digital Sanctuary. All rights reserved.</span>
        <div className="flex gap-md">
          <Link href="#" className="font-label-sm text-[12px] font-semibold text-on-surface-variant hover:text-primary transition-colors opacity-80 hover:opacity-100">Privacy Policy</Link>
          <Link href="#" className="font-label-sm text-[12px] font-semibold text-on-surface-variant hover:text-primary transition-colors opacity-80 hover:opacity-100">Terms of Service</Link>
          <Link href="#" className="font-label-sm text-[12px] font-semibold text-on-surface-variant hover:text-primary transition-colors opacity-80 hover:opacity-100">Security Guarantee</Link>
        </div>
      </footer>
    </div>
  );
}
