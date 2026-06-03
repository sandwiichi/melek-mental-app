"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 800);
  };

  return (
    <div className="bg-surface text-on-surface antialiased min-h-screen flex flex-col md:flex-row overflow-x-hidden font-body-md">
      {/* LEFT SIDE: Authentication Form */}
      <div className="w-full md:w-1/2 flex flex-col min-h-screen bg-surface-container-lowest px-container-margin md:px-xl relative z-10">
        {/* Header */}
        <header className="w-full py-container-margin md:py-xl shrink-0">
          <div className="flex items-center gap-sm">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-on-primary text-sm">spa</span>
            </div>
            <Link href="/" className="font-headline-md text-headline-md text-primary tracking-tight">
              Melek Mental
            </Link>
          </div>
        </header>

        <div className="flex-1 flex flex-col justify-center pb-xl max-w-md w-full mx-auto">
          {/* Title & Subtitle */}
          <div className="mb-lg">
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-sm">
              Selamat Datang di Ruang Amanmu.
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Masuk atau buat akun untuk memulai perjalananmu.
            </p>
          </div>

          {/* Toggle (Masuk / Daftar) */}
          <div className="bg-surface-container p-xs rounded-full flex mb-lg">
            <button 
              className={`flex-1 py-sm rounded-full font-label-md text-label-md transition-all ${isLogin ? 'bg-primary-container text-on-primary-container shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-high'}`}
              onClick={() => setIsLogin(true)}
            >
              Masuk
            </button>
            <button 
              className={`flex-1 py-sm rounded-full font-label-md text-label-md transition-all ${!isLogin ? 'bg-primary-container text-on-primary-container shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-high'}`}
              onClick={() => setIsLogin(false)}
            >
              Daftar
            </button>
          </div>

          {/* Social Login */}
          <div className="flex flex-col gap-sm mb-md">
            <button className="w-full flex items-center justify-center gap-sm py-sm px-md rounded-full border border-outline-variant bg-surface-container-lowest hover:bg-surface-container-low transition-colors text-on-surface font-label-md text-label-md">
              <img alt="Google" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAK0FTX9e6ahXKpOZny6o7ejTCQJuUBcj3pjvW0_5xuDqCmvf2H-wvWYD2HF6nLCVmA-DnVAZQqLzTKAdpMLdQRADfNUOvZ1wAT0VIOmUwDIGlP6X669hcobn5KULEFdi9SC-0T8lh-rIWToc1NKSqjA6Xo0CjdC5NEIGGkUeywwEzfsEymEH1Zts755OpaXuoE4bsh6_drmxM3O1brLZUum9IVhnG139wmJ1an2cPZEFt80HzI3He5YK1xcWTbLoP9CPjzW3xX-s2C" />
              Lanjutkan dengan Google
            </button>
            <button className="w-full flex items-center justify-center gap-sm py-sm px-md rounded-full border border-outline-variant bg-surface-container-lowest hover:bg-surface-container-low transition-colors text-on-surface font-label-md text-label-md">
              <img alt="Apple" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC58fPuOA0YVHlyA0ojpn9ehD1uU9iJwmCahcSYjvy61gcbwVsmNcANI-tFWccjxfQie66oMiyq5oUNfAbadrcesoY5jbNTbQ4cWwYDHKE2TFnuOtNukR6k12aizn1-gFyvjVk5OCl6rZi1lgDJ0HW3-7u7M13gwxhXd6XB99HDxXf-4xp57YxhQSCs51hTp--kJ8Fn92GDVGbhai4QtG11tMZXaTw0tndxmpsncd_rdpsJ_heSGsf0WoyMxu6iblG_5AeTgdUgvUim" />
              Lanjutkan dengan Apple
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-md mb-md">
            <div className="h-px bg-outline-variant flex-1"></div>
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">atau dengan email</span>
            <div className="h-px bg-outline-variant flex-1"></div>
          </div>

          {/* Form */}
          <form className="flex flex-col gap-md" onSubmit={handleSubmit}>
            {/* Name Field (Hidden by default for 'Masuk') */}
            {!isLogin && (
              <div className="flex flex-col gap-xs">
                <label className="font-label-sm text-label-sm text-on-surface" htmlFor="name">Nama Panggilan</label>
                <input className="w-full bg-surface-container-low border-transparent rounded-lg px-md py-sm font-body-md text-body-md text-on-surface placeholder-outline focus:ring-2 focus:ring-primary-fixed transition-all" id="name" placeholder="Misal: Budi" type="text" />
              </div>
            )}

            {/* Email Field */}
            <div className="flex flex-col gap-xs">
              <label className="font-label-sm text-label-sm text-on-surface" htmlFor="email">Email</label>
              <input className="w-full bg-surface-container-low border-transparent rounded-lg px-md py-sm font-body-md text-body-md text-on-surface placeholder-outline focus:ring-2 focus:ring-primary-fixed transition-all" id="email" placeholder="nama@email.com" type="email" />
            </div>

            {/* Password Field */}
            <div className="flex flex-col gap-xs">
              <div className="flex justify-between items-center">
                <label className="font-label-sm text-label-sm text-on-surface" htmlFor="password">Kata Sandi</label>
                {isLogin && (
                  <Link href="/lupa-password" className="font-label-sm text-label-sm text-primary hover:text-primary-fixed-dim transition-colors">Lupa kata sandi?</Link>
                )}
              </div>
              <div className="relative w-full">
                <input className="w-full bg-surface-container-low border-transparent rounded-lg pl-md pr-xl py-sm font-body-md text-body-md text-on-surface placeholder-outline focus:ring-2 focus:ring-primary-fixed transition-all" id="password" placeholder="••••••••" type="password" />
                <button className="absolute right-sm top-1/2 -translate-y-1/2 text-outline hover:text-on-surface transition-colors" type="button">
                  <span className="material-symbols-outlined text-[20px]">visibility_off</span>
                </button>
              </div>
            </div>

            {/* Terms Checkbox */}
            {!isLogin && (
              <div className="flex items-start gap-sm mt-xs">
                <input className="mt-1 rounded text-secondary focus:ring-secondary-container bg-surface-container-low border-outline-variant" id="terms" type="checkbox" />
                <label className="font-body-md text-[14px] leading-relaxed text-on-surface-variant" htmlFor="terms">
                  Saya setuju dengan <Link className="text-primary hover:underline" href="#">Syarat Ketentuan</Link> dan <Link className="text-primary hover:underline" href="#">Kebijakan Privasi</Link>.
                </label>
              </div>
            )}

            {/* CTA Button */}
            <button 
              className="w-full mt-sm py-sm px-lg rounded-full font-label-md text-label-md bg-secondary text-on-secondary hover:bg-secondary-fixed-dim hover:text-on-secondary-fixed transition-all shadow-sm flex justify-center items-center gap-xs disabled:opacity-70" 
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
              ) : (
                <>
                  {isLogin ? "Masuk" : "Buat Akun"}
                  <span className="material-symbols-outlined text-[18px]">{isLogin ? "arrow_forward" : "person_add"}</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* RIGHT SIDE: Decorative Gradient & Glassmorphism */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-[#e8ddff] via-[#ffdcbe] to-[#d2ebb6] relative items-center justify-center overflow-hidden">
        {/* Abstract Shapes (Images) */}
        <img 
          alt="3D floating shape" 
          className="absolute top-1/4 left-1/4 w-48 h-48 object-cover rounded-full mix-blend-overlay opacity-50 animate-bounce" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUZIZYx-H7UKw8opJ3JLF_t9HxeUVMRLErT15Dt8FaEZEdgTGJUZW0nLt4OMzoY7pDeMz-FdFpA-OneCrM0c9CA6RnGRITwNe7QLM6m62o0DPlmizDmjR9i2SC7ClE98caJWFSp4GY7VeKG0qlmqWt1RKgaWJRtouxalpOwjcxHG4Ok8ithp4SbWA7TKB2ymq3TNPPf5-5irAQsLutVVd97dncUrVQ6mDHC5W7lwfK_CmCO75avESp9olu-DQkkTn2QSJftnUG4FAW" 
        />
        <img 
          alt="3D floating shape 2" 
          className="absolute bottom-1/4 right-1/4 w-64 h-64 object-cover rounded-full mix-blend-overlay opacity-40 animate-pulse" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-J-yPkuHpNBbCF9R9TTCgq7XGUl3hcV5mIGowA_7xonKjYDDBOit7bDa9logHdL9KvxzEJtWPnEbrhHrEcO1e5Nlm8aAJ2aDZXG6CSY3EBmnKP9JlE2rLXPvquzaC5tPyY743aVd6CXjLUegjNd_SKIUPWviZ2gm161-mu_8apqq04W7GJy6NASSDgeTv_bRJRpfu-7ZOi3VCd7slfvTD0JCGf0cZan0FkfyJjqJQxyfuC52NZEVVkcoj_NlGvkfjcd0E0EwRcJyq" 
        />
        
        {/* Glassmorphism Card */}
        <div className="bg-white/15 backdrop-blur-md border border-white/30 shadow-[0_8px_32px_0_rgba(103,75,181,0.15)] rounded-2xl p-lg max-w-md mx-md relative z-10 text-center">
          <span className="material-symbols-outlined text-primary text-[48px] mb-md opacity-80" style={{ fontVariationSettings: "'FILL' 1" }}>format_quote</span>
          <p className="font-headline-md text-headline-md text-on-primary-fixed leading-snug mb-sm">
            "Satu langkah kecil untuk lebih mengenali dirimu hari ini. Kami di sini untuk mendengarkan."
          </p>
          <div className="w-12 h-1 bg-primary-fixed-dim rounded-full mx-auto mt-md opacity-50"></div>
        </div>
      </div>
    </div>
  );
}
