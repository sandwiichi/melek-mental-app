"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BottomNav() {
  const pathname = usePathname();

  // Hide bottom nav on landing page or auth pages if desired, but for now we render it 
  // or maybe only render it for app routes (like /dashboard, /journal, /portal, /profile)
  const isAppRoute = pathname === "/dashboard" || pathname === "/journal-user" || pathname === "/portal-waras" || pathname === "/profile";

  if (!isAppRoute) return null;

  return (
    <nav className="md:hidden flex justify-around items-center px-4 pb-6 pt-2 w-full fixed bottom-0 z-50 rounded-t-3xl bg-surface/80 dark:bg-surface-dim/90 backdrop-blur-xl shadow-xl border-t border-white/20 duration-200 ease-out">
      <Link 
        href="/dashboard" 
        className={`flex flex-col items-center justify-center rounded-2xl px-4 py-2 active:scale-95 transition-transform ${pathname === '/dashboard' ? 'bg-primary-container/80 dark:bg-primary-fixed-variant text-on-primary-container dark:text-primary-fixed' : 'text-on-surface-variant dark:text-outline p-2'}`}
      >
        <span className="material-symbols-outlined" style={{ fontVariationSettings: pathname === '/dashboard' ? '"FILL" 1' : '"FILL" 0' }}>dashboard</span>
        <span className="font-label-sm text-label-sm mt-1">Dashboard</span>
      </Link>
      
      <Link 
        href="/journal-user" 
        className={`flex flex-col items-center justify-center rounded-2xl px-4 py-2 active:scale-95 transition-transform ${pathname === '/journal-user' ? 'bg-primary-container/80 dark:bg-primary-fixed-variant text-on-primary-container dark:text-primary-fixed' : 'text-on-surface-variant dark:text-outline p-2'}`}
      >
        <span className="material-symbols-outlined" style={{ fontVariationSettings: pathname === '/journal-user' ? '"FILL" 1' : '"FILL" 0' }}>edit_document</span>
        <span className="font-label-sm text-label-sm mt-1">Jurnal</span>
      </Link>
      
      <Link 
        href="/portal-waras" 
        className={`flex flex-col items-center justify-center rounded-2xl px-4 py-2 active:scale-95 transition-transform ${pathname === '/portal-waras' ? 'bg-primary-container/80 dark:bg-primary-fixed-variant text-on-primary-container dark:text-primary-fixed' : 'text-on-surface-variant dark:text-outline p-2'}`}
      >
        <span className="material-symbols-outlined" style={{ fontVariationSettings: pathname === '/portal-waras' ? '"FILL" 1' : '"FILL" 0' }}>forum</span>
        <span className="font-label-sm text-label-sm mt-1">Portal</span>
      </Link>
      
      <Link 
        href="/profile" 
        className={`flex flex-col items-center justify-center rounded-2xl px-4 py-2 active:scale-95 transition-transform ${pathname === '/profile' ? 'bg-primary-container/80 dark:bg-primary-fixed-variant text-on-primary-container dark:text-primary-fixed' : 'text-on-surface-variant dark:text-outline p-2'}`}
      >
        <span className="material-symbols-outlined" style={{ fontVariationSettings: pathname === '/profile' ? '"FILL" 1' : '"FILL" 0' }}>person</span>
        <span className="font-label-sm text-label-sm mt-1">Profile</span>
      </Link>
    </nav>
  );
}
