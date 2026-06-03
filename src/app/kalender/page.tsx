"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Kalender() {
  const router = useRouter();
  const [isTzDropdownOpen, setIsTzDropdownOpen] = useState(false);
  const [selectedTz, setSelectedTz] = useState("JST");

  return (
    <div className="bg-background min-h-screen flex items-center justify-center relative overflow-hidden text-on-background font-body-md selection:bg-primary-container selection:text-on-primary-container">
      {/* Background Layer: Blurred Booking Page */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center blur-md scale-105" 
        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD3EfDX1M07qWnGJvEmuGDcS2qsHmxq5UpwSUvqUjMF3DJLt5ZZLugqJNaMlR3-UML-3oFPqDMLnA9cYUOvcBsirDkiS0_mCoRSGK5fDFLiu8iVvW3OLBHWEXWhVRpV1YtGsBEU0KXagdn0ULYn-61T42AYZEpnBWC_bwYy0sSvCIN-Yf8joWLFIKAB2Iqqs2w_VAGw7_P3EIAmnQSV3_r3Nkwv292Yjk47j_WgZJeOKtvctG3_AdVto6V8cG6sBsijqrdsq698U3Fi")' }}
      ></div>
      <div className="absolute inset-0 z-0 bg-surface/40 backdrop-blur-sm"></div>
      
      {/* Modal Container */}
      <main className="relative z-10 w-full max-w-[800px] mx-container-margin md:mx-auto bg-surface/85 backdrop-blur-[24px] rounded-xl shadow-[0_20px_60px_rgba(103,75,181,0.15)] flex flex-col md:flex-row overflow-hidden border border-surface-container-highest max-h-[90vh]">
        {/* Left Side: Calendar (Takes up more space on desktop) */}
        <div className="flex-1 p-md md:p-lg flex flex-col border-b md:border-b-0 md:border-r border-surface-container-highest overflow-y-auto hide-scrollbar">
          {/* Header */}
          <div className="flex justify-between items-start mb-md">
            <div className="w-full relative">
              <h2 className="font-headline-md text-[24px] font-semibold text-on-surface mb-xs">Pilih Tanggal & Waktu Sesi</h2>
              
              {/* Timezone Toggle */}
              <button 
                className="flex items-center w-full px-5 py-3 bg-white/40 hover:bg-white/60 rounded-xl transition-all border border-white/20 shadow-sm text-left mt-4 group cursor-pointer" 
                onClick={() => setIsTzDropdownOpen(!isTzDropdownOpen)}
              >
                <div className="flex items-center gap-3 w-full">
                  <div className="flex flex-col text-left">
                    <span className="font-label-sm text-[10px] font-semibold uppercase tracking-wider text-on-surface-variant/70">Zona Waktu</span>
                    <span className="font-label-md text-[14px] font-semibold text-on-surface">
                      {selectedTz === 'JST' ? 'JST (Waktu Standar Jepang) GMT+9' : 'WIB (Waktu Indonesia Barat) GMT+7'}
                    </span>
                  </div>
                  <span className={`material-symbols-outlined text-primary ml-auto transition-transform ${isTzDropdownOpen ? 'rotate-180' : 'group-hover:translate-y-0.5'}`} style={{ fontSize: '20px', fontVariationSettings: "'wght' 300" }}>keyboard_arrow_down</span>
                </div>
              </button>

              {/* Dropdown */}
              {isTzDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-full bg-surface/95 backdrop-blur-xl rounded-lg shadow-xl border border-surface-container-highest z-20 py-2 overflow-hidden">
                  <div 
                    className={`px-4 py-3 cursor-pointer font-label-md text-[14px] font-semibold flex justify-between items-center border-l-4 transition-colors ${selectedTz === 'JST' ? 'bg-primary/5 text-primary border-primary' : 'hover:bg-surface-container-low text-on-surface-variant border-transparent'}`}
                    onClick={() => { setSelectedTz('JST'); setIsTzDropdownOpen(false); }}
                  >
                    JST (Waktu Standar Jepang) GMT+9
                    {selectedTz === 'JST' && <span className="material-symbols-outlined text-primary" style={{ fontSize: '18px' }}>check</span>}
                  </div>
                  <div 
                    className={`px-4 py-3 cursor-pointer font-label-md text-[14px] font-semibold flex justify-between items-center border-l-4 transition-colors ${selectedTz === 'WIB' ? 'bg-primary/5 text-primary border-primary' : 'hover:bg-surface-container-low text-on-surface-variant border-transparent'}`}
                    onClick={() => { setSelectedTz('WIB'); setIsTzDropdownOpen(false); }}
                  >
                    WIB (Waktu Indonesia Barat) GMT+7
                    {selectedTz === 'WIB' && <span className="material-symbols-outlined text-primary" style={{ fontSize: '18px' }}>check</span>}
                  </div>
                </div>
              )}
            </div>
            
            {/* Close Button (Mobile Only, Desktop handles it top right of right panel) */}
            <Link href="/profil-psikolog" className="md:hidden p-2 rounded-full hover:bg-surface-container-high transition-colors text-on-surface-variant shrink-0 ml-4">
              <span className="material-symbols-outlined">close</span>
            </Link>
          </div>
          
          {/* Calendar Area */}
          <div className="mt-4 flex-1">
            <div className="flex justify-between items-center mb-md">
              <button className="p-2 rounded-full hover:bg-surface-container-high transition-colors text-on-surface-variant">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <h3 className="font-label-md text-[14px] font-semibold text-on-surface">Juni 2026</h3>
              <button className="p-2 rounded-full hover:bg-surface-container-high transition-colors text-on-surface-variant">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
            
            {/* Days of Week */}
            <div className="grid grid-cols-7 gap-1 text-center mb-2">
              <div className="font-label-sm text-[12px] font-semibold text-on-surface-variant/60 py-2">Min</div>
              <div className="font-label-sm text-[12px] font-semibold text-on-surface-variant/60 py-2">Sen</div>
              <div className="font-label-sm text-[12px] font-semibold text-on-surface-variant/60 py-2">Sel</div>
              <div className="font-label-sm text-[12px] font-semibold text-on-surface-variant/60 py-2">Rab</div>
              <div className="font-label-sm text-[12px] font-semibold text-on-surface-variant/60 py-2">Kam</div>
              <div className="font-label-sm text-[12px] font-semibold text-on-surface-variant/60 py-2">Jum</div>
              <div className="font-label-sm text-[12px] font-semibold text-on-surface-variant/60 py-2">Sab</div>
            </div>
            
            {/* Dates Grid */}
            <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center font-body-md text-[16px]">
              {/* Previous Month Empty Slots */}
              <div></div>
              
              {/* Row 1 */}
              <button className="aspect-square flex flex-col items-center justify-center rounded-full text-on-surface-variant/30 cursor-not-allowed relative" disabled>
                1
              </button>
              
              {/* Selected Date */}
              <button className="aspect-square flex flex-col items-center justify-center rounded-full bg-secondary text-on-secondary font-bold shadow-sm relative transform scale-105 transition-transform">
                2
              </button>
              
              <button className="aspect-square flex flex-col items-center justify-center rounded-full text-on-surface hover:bg-surface-container-high transition-colors relative">
                3
                <span className="absolute bottom-1.5 w-1 h-1 rounded-full bg-secondary"></span>
              </button>
              
              <button className="aspect-square flex flex-col items-center justify-center rounded-full text-on-surface hover:bg-surface-container-high transition-colors relative">
                4
                <span className="absolute bottom-1.5 w-1 h-1 rounded-full bg-secondary"></span>
              </button>
              
              <button className="aspect-square flex flex-col items-center justify-center rounded-full text-on-surface hover:bg-surface-container-high transition-colors relative">
                5
              </button>
              
              <button className="aspect-square flex flex-col items-center justify-center rounded-full text-on-surface hover:bg-surface-container-high transition-colors relative">
                6
              </button>
              
              {/* Row 2 */}
              <button className="aspect-square flex flex-col items-center justify-center rounded-full text-on-surface hover:bg-surface-container-high transition-colors relative">
                7
              </button>
              
              <button className="aspect-square flex flex-col items-center justify-center rounded-full text-on-surface hover:bg-surface-container-high transition-colors relative">
                8
                <span className="absolute bottom-1.5 w-1 h-1 rounded-full bg-secondary"></span>
              </button>
              
              <button className="aspect-square flex flex-col items-center justify-center rounded-full text-on-surface hover:bg-surface-container-high transition-colors relative">
                9
              </button>
              
              <button className="aspect-square flex flex-col items-center justify-center rounded-full text-on-surface hover:bg-surface-container-high transition-colors relative">
                10
                <span className="absolute bottom-1.5 w-1 h-1 rounded-full bg-secondary"></span>
              </button>
              
              <button className="aspect-square flex flex-col items-center justify-center rounded-full text-on-surface hover:bg-surface-container-high transition-colors relative">
                11
              </button>
              
              <button className="aspect-square flex flex-col items-center justify-center rounded-full text-on-surface hover:bg-surface-container-high transition-colors relative">
                12
              </button>
              
              <button className="aspect-square flex flex-col items-center justify-center rounded-full text-on-surface hover:bg-surface-container-high transition-colors relative">
                13
              </button>
              
              {/* Simulating rest of month simply for visual structure */}
              <button className="aspect-square flex flex-col items-center justify-center rounded-full text-on-surface hover:bg-surface-container-high transition-colors relative">14</button>
              <button className="aspect-square flex flex-col items-center justify-center rounded-full text-on-surface hover:bg-surface-container-high transition-colors relative">15</button>
              <button className="aspect-square flex flex-col items-center justify-center rounded-full text-on-surface hover:bg-surface-container-high transition-colors relative">16</button>
              <button className="aspect-square flex flex-col items-center justify-center rounded-full text-on-surface hover:bg-surface-container-high transition-colors relative">17</button>
              <button className="aspect-square flex flex-col items-center justify-center rounded-full text-on-surface hover:bg-surface-container-high transition-colors relative">18</button>
              <button className="aspect-square flex flex-col items-center justify-center rounded-full text-on-surface hover:bg-surface-container-high transition-colors relative">19</button>
              <button className="aspect-square flex flex-col items-center justify-center rounded-full text-on-surface hover:bg-surface-container-high transition-colors relative">20</button>
            </div>
            
            <div className="mt-4 flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              <span className="font-label-sm text-[12px] font-semibold text-on-surface-variant">Tersedia jadwal</span>
            </div>
          </div>
        </div>
        
        {/* Right Side: Time Slots & Footer */}
        <div className="flex-1 flex flex-col bg-surface/50 relative">
          {/* Desktop Close Button */}
          <Link href="/profil-psikolog" className="hidden md:flex absolute top-4 right-4 p-2 rounded-full hover:bg-surface-container-high transition-colors text-on-surface-variant z-20">
            <span className="material-symbols-outlined">close</span>
          </Link>
          
          {/* Time Slots Content */}
          <div className="p-md md:p-lg flex-1 overflow-y-auto hide-scrollbar pb-[140px] md:pb-[120px]">
            <h3 className="font-headline-md text-[24px] font-semibold text-on-surface mb-xs hidden md:block opacity-0">Spacer</h3> {/* Alignment trick */}
            <p className="font-label-md text-[14px] font-semibold text-on-surface-variant mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary" style={{ fontSize: '20px' }}>event</span>
              Selasa, 2 Juni 2026
            </p>
            
            {/* Siang Group */}
            <div className="mb-8">
              <h4 className="font-label-sm text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-tertiary" style={{ fontSize: '16px' }}>light_mode</span>
                Siang
              </h4>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                <button className="py-3 px-4 rounded-full border border-outline-variant bg-surface-container-lowest hover:border-primary hover:bg-primary/5 font-label-md text-[14px] font-semibold text-on-surface transition-all">
                  13:00
                </button>
                <button className="py-3 px-4 rounded-full border border-outline-variant bg-surface-container-lowest hover:border-primary hover:bg-primary/5 font-label-md text-[14px] font-semibold text-on-surface transition-all">
                  14:30
                </button>
                <button className="py-3 px-4 rounded-full border border-outline-variant bg-surface-container-lowest hover:border-primary hover:bg-primary/5 font-label-md text-[14px] font-semibold text-on-surface transition-all">
                  15:00
                </button>
              </div>
            </div>
            
            {/* Malam Group */}
            <div>
              <h4 className="font-label-sm text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary" style={{ fontSize: '16px' }}>dark_mode</span>
                Malam
              </h4>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                {/* Selected Slot */}
                <button className="py-3 px-4 rounded-full border-2 border-primary bg-primary/10 font-label-md text-[14px] font-semibold text-primary transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(103,75,181,0.15)] scale-105">
                  19:00
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1", fontSize: '16px' }}>check_circle</span>
                </button>
                <button className="py-3 px-4 rounded-full border border-outline-variant bg-surface-container-lowest hover:border-primary hover:bg-primary/5 font-label-md text-[14px] font-semibold text-on-surface transition-all">
                  20:00
                </button>
              </div>
            </div>
          </div>
          
          {/* Sticky Action Footer */}
          <div className="absolute bottom-0 left-0 right-0 p-md bg-surface/90 backdrop-blur-md border-t border-surface-container-highest flex flex-col gap-3 rounded-b-xl md:rounded-bl-none">
            <p className="font-label-sm text-[12px] font-semibold text-on-surface-variant text-center">
              Jadwal terpilih: <span className="font-bold text-on-surface">Selasa, 2 Juni 2026 pukul 19:00 {selectedTz}</span>
            </p>
            <Link href="/profil-psikolog" className="w-full block text-center py-4 rounded-full bg-primary text-on-primary font-label-md text-[14px] font-semibold shadow-md hover:shadow-lg hover:bg-on-primary-fixed-variant transition-all active:scale-[0.98]">
              Simpan Jadwal Ini
            </Link>
          </div>
        </div>
      </main>

      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
      `}} />
    </div>
  );
}
