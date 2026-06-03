import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full py-12 px-container-margin flex flex-col md:flex-row justify-between items-center gap-6 bg-surface-container-low border-t border-outline-variant/20 max-w-7xl mx-auto">
      <div className="font-headline-sm text-headline-sm font-bold text-primary">Melek Mental</div>
      <div className="flex flex-wrap justify-center gap-6">
        <Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors duration-200" href="#">Tentang Kami</Link>
        <Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors duration-200" href="#">Kebijakan Privasi</Link>
        <Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors duration-200" href="#">S&amp;K</Link>
        <Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors duration-200" href="#">Bantuan</Link>
      </div>
      <div className="flex gap-4">
        {/* Social Icons Placeholders */}
        <a className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-primary-fixed hover:text-primary transition-colors" href="#">
          <span className="material-symbols-outlined text-sm">public</span>
        </a>
        <a className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-primary-fixed hover:text-primary transition-colors" href="#">
          <span className="material-symbols-outlined text-sm">mail</span>
        </a>
      </div>
      <div className="font-label-sm text-label-sm text-on-surface-variant w-full md:w-auto text-center mt-4 md:mt-0">
        © 2024 Melek Mental.
      </div>
    </footer>
  );
}
