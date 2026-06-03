"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-background/80 backdrop-blur-md flex justify-between items-center px-container-margin py-4 transition-all duration-300 shadow-sm" id="navbar">
      <div className="max-w-7xl mx-auto flex justify-between items-center w-full">
        <Link href="/" className="font-headline-md text-headline-md font-bold text-primary">
          Melek Mental
        </Link>
        <div className="hidden md:flex items-center gap-8 relative">
          <Link href="/#beranda" className="nav-link relative font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-200">Beranda</Link>
          <Link href="/#jurnal" className="nav-link relative font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-200">Curhat</Link>
          <Link href="/#psikolog" className="nav-link relative font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-200">Konseling</Link>
          <Link href="/#artikel" className="nav-link relative font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-200">Asupan Waras</Link>
          <Link href="/#komunitas" className="nav-link relative font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-200">Portal Waras</Link>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <Link href="/login" className="font-label-md text-label-md px-6 py-2 rounded-full transition-colors shadow-sm bg-primary text-on-primary hover:bg-on-primary-fixed-variant">
            Masuk / Daftar
          </Link>
        </div>
        <button 
          className="md:hidden text-on-surface p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="material-symbols-outlined">{isMenuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-surface shadow-lg border-t border-surface-variant/30 md:hidden flex flex-col p-4 gap-4">
          <Link href="/#beranda" onClick={() => setIsMenuOpen(false)} className="font-body-md text-on-surface-variant hover:text-primary">Beranda</Link>
          <Link href="/#jurnal" onClick={() => setIsMenuOpen(false)} className="font-body-md text-on-surface-variant hover:text-primary">Curhat</Link>
          <Link href="/#psikolog" onClick={() => setIsMenuOpen(false)} className="font-body-md text-on-surface-variant hover:text-primary">Konseling</Link>
          <Link href="/#artikel" onClick={() => setIsMenuOpen(false)} className="font-body-md text-on-surface-variant hover:text-primary">Asupan Waras</Link>
          <Link href="/#komunitas" onClick={() => setIsMenuOpen(false)} className="font-body-md text-on-surface-variant hover:text-primary">Portal Waras</Link>
          <hr className="border-surface-variant" />
          <Link href="/login" onClick={() => setIsMenuOpen(false)} className="font-label-md bg-primary text-on-primary py-2 rounded-full text-center hover:bg-on-primary-fixed-variant">
            Masuk / Daftar
          </Link>
        </div>
      )}
    </nav>
  );
}
