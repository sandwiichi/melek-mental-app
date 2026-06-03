"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function LupaPassword() {
  const [isSent, setIsSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsSent(true);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex items-center justify-center p-container-margin relative overflow-hidden">
      {/* Abstract Ambient Background Shapes for Soft UI feel */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] bg-primary-container/20 rounded-full blur-[100px]"></div>
        <div className="absolute top-[60%] -right-[10%] w-[50vw] h-[50vw] bg-secondary-container/20 rounded-full blur-[80px]"></div>
      </div>

      {/* Auth Card Container */}
      <main className="w-full max-w-md">
        {/* Logo / Brand Anchor */}
        <div className="text-center mb-8">
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-primary tracking-tight">Melek Mental</h1>
        </div>

        {/* Glassmorphism Card */}
        <div className="bg-surface-container-lowest/80 backdrop-blur-md rounded-[2rem] p-8 md:p-10 shadow-[0_8px_32px_rgba(103,75,181,0.05)] border border-surface-variant/50 relative overflow-hidden">
          
          {/* Soft Illustration / Icon Area */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-primary-fixed rounded-full flex items-center justify-center shadow-sm shadow-primary/10">
              <span className="material-symbols-outlined text-primary text-[40px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                vpn_key
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="text-center mb-8">
            <h2 className="font-headline-md text-headline-md text-on-surface mb-3">Lupa Kata Sandi?</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Jangan khawatir, kami akan membantu Anda masuk kembali ke ruang aman Anda. Masukkan email yang terdaftar untuk menerima tautan pemulihan.
            </p>
          </div>

          {/* Form */}
          {!isSent ? (
            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Input Field */}
              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant mb-2" htmlFor="email">Alamat Email</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-outline-variant">mail</span>
                  </div>
                  <input 
                    className="block w-full pl-11 pr-4 py-3 bg-surface-container border-transparent rounded-full focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest focus:border-transparent transition-all font-body-md text-body-md text-on-surface placeholder-outline-variant" 
                    id="email" 
                    name="email" 
                    placeholder="contoh@email.com" 
                    required 
                    type="email" 
                  />
                </div>
              </div>
              
              {/* Submit Button */}
              <button 
                className="w-full py-3 px-6 bg-gradient-to-r from-primary to-primary-container text-on-primary font-label-md text-label-md rounded-full shadow-[0_4px_14px_0_rgba(103,75,181,0.25)] hover:shadow-[0_6px_20px_rgba(103,75,181,0.35)] hover:scale-[1.02] transition-all duration-200 flex justify-center items-center" 
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="material-symbols-outlined animate-spin">progress_activity</span>
                ) : (
                  "Kirim Tautan Pemulihan"
                )}
              </button>
            </form>
          ) : (
            /* Success State */
            <div className="flex flex-col items-center justify-center text-center py-4 transition-opacity duration-300">
              <div className="w-12 h-12 bg-secondary-container rounded-full flex items-center justify-center mb-4 text-on-secondary-container">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Tautan Terkirim!</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">Silakan periksa kotak masuk email Anda.</p>
            </div>
          )}

          {/* Secondary Action */}
          <div className="mt-8 text-center">
            <Link className="inline-flex items-center gap-2 font-label-md text-label-md text-primary hover:text-primary-container transition-colors" href="/login">
              <span className="material-symbols-outlined text-[18px]">arrow_back</span>
              Kembali ke Login
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
