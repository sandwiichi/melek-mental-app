"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Settings() {
  const router = useRouter();

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col antialiased selection:bg-primary-container selection:text-on-primary-container pt-xl pb-24 md:pb-0">
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full flex justify-between items-center px-container-margin py-base max-w-7xl mx-auto bg-surface/80 backdrop-blur-md shadow-sm shadow-primary/5 z-50">
        <div className="flex items-center gap-sm">
          {/* Back Button for Settings intent */}
          <button onClick={() => router.back()} className="p-2 rounded-full hover:bg-primary-container/20 transition-colors duration-300 text-on-surface-variant">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <Link href="/dashboard" className="font-headline-md text-primary font-bold tracking-tight text-[28px] md:text-[24px] cursor-pointer">
            Melek Mental
          </Link>
        </div>
        <div className="flex items-center gap-base">
          <Link href="/notifications" className="p-2 rounded-full hover:bg-primary-container/20 transition-colors duration-300 text-on-surface-variant">
            <span className="material-symbols-outlined">notifications</span>
          </Link>
          <button className="p-2 rounded-full hover:bg-primary-container/20 transition-colors duration-300 text-primary font-bold">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>settings</span>
          </button>
          <Link href="/profile" className="w-8 h-8 rounded-full bg-surface-container-highest overflow-hidden ml-2 ring-2 ring-primary/20 cursor-pointer block">
            <img 
              alt="User profile picture" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpWMr_FCGrs08rKV9m83qRxXoUD6rsI7MT_I6U72Vf7kVVgPx64Kgc4HL-iOBmgm-8848Qwi1GblPPEboNhzymICwbhS5zth7wYf6vC42S-vLhYMpBW2qPsTIjZ1i7Sb_-6KTc4Q_FmAWHxzsqcWrzoe1PJQ84zCXLNbmEdxSrcNEaPnpAVe4cbE-zGReW-PCknV6icfprJq5iauF9X2hdEIPsa5v9QspWeadyLUWOedVesifXrOkTmSS1hyQIxNFEU4kIm7en1x8e" 
            />
          </Link>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-container-margin md:px-lg flex justify-center mt-md items-start relative">
        {/* Settings Content Area */}
        <section className="w-full max-w-4xl flex flex-col gap-xl pb-16">
          {/* Trust Message */}
          <div className="flex items-start gap-sm p-4 rounded-2xl bg-surface-container-low border border-surface-container-highest mb-sm">
            <span className="material-symbols-outlined text-secondary shrink-0">shield</span>
            <p className="font-label-sm text-label-sm text-on-surface-variant">Data pribadimu aman dan tidak akan pernah dibagikan tanpa izinmu.</p>
          </div>

          {/* Akun Section */}
          <div className="flex flex-col gap-md">
            <h3 className="font-headline-md text-[24px] text-on-surface font-semibold">Akun</h3>
            
            {/* Account Card */}
            <div className="bg-surface-container-lowest rounded-2xl border border-surface-container shadow-sm shadow-primary/5 overflow-hidden">
              <div className="p-md flex flex-col md:flex-row items-start md:items-center justify-between gap-md border-b border-surface-container-high">
                <div className="flex items-center gap-md">
                  <div className="w-16 h-16 rounded-full bg-surface-container-highest overflow-hidden ring-4 ring-surface">
                    <img 
                      alt="User profile picture enlarged" 
                      className="w-full h-full object-cover" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRM65T_peLsBRo_-RORDpIxiQO70j98P9DPEbKyM_p-dtpzPERMDC5JmkjoVU_CpTP7wJ3iN6iUcWmkvcSCh9tCtRJq_1NQnqbTf9FBewcN62-g9DNAW_MQ5x48mu2Zh-FxfoHyxZh8GmC95VZGt6J7Bjw9pdygxXjYhjvr7GcBR9cwCVDNSYjzX7lUd281wRFIEK4c2xzJhl3QASvv1NHVIVcOt6yPBCll9Ars3Y_rEsEgS_2o9a8tqh7dIbLLbQQtNyUXXWgNgyi" 
                    />
                  </div>
                  <div>
                    <h4 className="font-body-lg text-[18px] font-semibold text-on-surface">Maya Angelou</h4>
                    <p className="font-body-md text-[16px] text-on-surface-variant">maya.angelou@example.com</p>
                  </div>
                </div>
                <button className="px-6 py-2 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-label-md text-[14px] font-semibold transition-colors">
                  Ubah Foto
                </button>
              </div>
              <div className="p-md flex flex-col gap-md">
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                  <div>
                    <h5 className="font-label-md text-[14px] font-semibold text-on-surface">Alamat Email</h5>
                    <p className="font-body-md text-[16px] text-on-surface-variant">maya.angelou@example.com</p>
                  </div>
                  <button className="text-primary font-label-md text-[14px] font-semibold hover:opacity-80 transition-opacity">Ubah Email</button>
                </div>
                <div className="w-full h-px bg-surface-container-high"></div>
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                  <div>
                    <h5 className="font-label-md text-[14px] font-semibold text-on-surface">Kata Sandi</h5>
                    <p className="font-body-md text-[16px] text-on-surface-variant">Terakhir diubah 3 bulan lalu</p>
                  </div>
                  <button className="px-6 py-2 rounded-full border border-outline-variant text-on-surface font-label-md text-[14px] font-semibold hover:bg-surface-container transition-colors">Reset Sandi</button>
                </div>
              </div>
            </div>

            {/* Linked Accounts */}
            <h3 className="font-headline-md text-[24px] font-semibold text-on-surface mt-sm">Akun Tertaut</h3>
            <div className="bg-surface-container-lowest rounded-2xl border border-surface-container shadow-sm shadow-primary/5 flex flex-col">
              <div className="p-md flex justify-between items-center border-b border-surface-container-high">
                <div className="flex items-center gap-sm">
                  <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center">
                    <span className="material-symbols-outlined">account_circle</span>
                  </div>
                  <div>
                    <h5 className="font-label-md text-[14px] font-semibold text-on-surface">Google</h5>
                    <p className="font-label-sm text-[12px] text-secondary font-medium">Tertaut</p>
                  </div>
                </div>
                <button className="text-on-surface-variant font-label-md text-[14px] font-semibold hover:text-error transition-colors">Putuskan</button>
              </div>
              <div className="p-md flex justify-between items-center">
                <div className="flex items-center gap-sm">
                  <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center">
                    <span className="material-symbols-outlined">phone_iphone</span>
                  </div>
                  <div>
                    <h5 className="font-label-md text-[14px] font-semibold text-on-surface">Apple</h5>
                    <p className="font-label-sm text-[12px] text-on-surface-variant font-medium">Belum tertaut</p>
                  </div>
                </div>
                <button className="px-4 py-2 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-label-md text-[14px] font-semibold transition-colors">Tautkan</button>
              </div>
            </div>
          </div>

          {/* Keamanan & Privasi Section */}
          <div className="flex flex-col gap-md">
            <h3 className="font-headline-md text-[24px] font-semibold text-on-surface">Keamanan & Privasi</h3>
            <div className="bg-surface-container-lowest rounded-2xl border border-surface-container shadow-sm shadow-primary/5 flex flex-col">
              <div className="p-md flex justify-between items-center border-b border-surface-container-high">
                <div>
                  <h5 className="font-label-md text-[14px] font-semibold text-on-surface">Autentikasi Dua Faktor (2FA)</h5>
                  <p className="font-body-md text-[16px] text-on-surface-variant">Tambahkan lapisan keamanan ekstra pada akunmu.</p>
                </div>
                <div className="relative inline-block w-12 align-middle select-none transition duration-200 ease-in">
                  <input type="checkbox" name="toggle" id="toggle-2fa" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer transition-colors duration-200 ease-in-out" />
                  <label htmlFor="toggle-2fa" className="toggle-label block overflow-hidden h-6 rounded-full bg-surface-container-high cursor-pointer transition-colors duration-200 ease-in-out"></label>
                </div>
              </div>
              <div className="p-md flex justify-between items-center border-b border-surface-container-high">
                <div>
                  <h5 className="font-label-md text-[14px] font-semibold text-on-surface">Riwayat Sesi</h5>
                  <p className="font-body-md text-[16px] text-on-surface-variant">Lihat perangkat yang aktif saat ini.</p>
                </div>
                <button className="px-4 py-2 rounded-full border border-outline-variant text-on-surface font-label-md text-[14px] font-semibold hover:bg-surface-container transition-colors">Lihat Sesi</button>
              </div>
              <div className="p-md flex justify-between items-center">
                <div>
                  <h5 className="font-label-md text-[14px] font-semibold text-on-surface">Visibilitas Profil</h5>
                  <p className="font-body-md text-[16px] text-on-surface-variant">Siapa yang dapat melihat profilmu di komunitas.</p>
                </div>
                <select className="bg-surface-container-high border-none rounded-full font-label-md text-[14px] font-semibold text-on-surface focus:ring-primary py-2 px-4 outline-none">
                  <option>Semua Orang</option>
                  <option>Hanya Teman</option>
                  <option>Pribadi</option>
                </select>
              </div>
            </div>
          </div>

          {/* Notifikasi Section */}
          <div className="flex flex-col gap-md">
            <h3 className="font-headline-md text-[24px] font-semibold text-on-surface">Notifikasi</h3>
            <div className="bg-surface-container-lowest rounded-2xl border border-surface-container shadow-sm shadow-primary/5 p-md flex flex-col gap-md">
              <div className="flex justify-between items-center">
                <div>
                  <h5 className="font-label-md text-[14px] font-semibold text-on-surface">Pengingat Jurnal & Check-in</h5>
                  <p className="font-body-md text-[16px] text-on-surface-variant">Email, Push, WhatsApp</p>
                </div>
                <div className="relative inline-block w-12 align-middle select-none">
                  <input type="checkbox" defaultChecked name="toggle-notif-1" id="toggle-notif-1" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer transition-colors duration-200 ease-in-out" />
                  <label htmlFor="toggle-notif-1" className="toggle-label block overflow-hidden h-6 rounded-full bg-primary-container cursor-pointer transition-colors duration-200 ease-in-out"></label>
                </div>
              </div>
              <div className="w-full h-px bg-surface-container-high"></div>
              <div className="flex justify-between items-center">
                <div>
                  <h5 className="font-label-md text-[14px] font-semibold text-on-surface">Pelukan Komunitas (Community Hugs)</h5>
                  <p className="font-body-md text-[16px] text-on-surface-variant">Push notification</p>
                </div>
                <div className="relative inline-block w-12 align-middle select-none">
                  <input type="checkbox" defaultChecked name="toggle-notif-2" id="toggle-notif-2" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer transition-colors duration-200 ease-in-out" />
                  <label htmlFor="toggle-notif-2" className="toggle-label block overflow-hidden h-6 rounded-full bg-primary-container cursor-pointer transition-colors duration-200 ease-in-out"></label>
                </div>
              </div>
              <div className="w-full h-px bg-surface-container-high"></div>
              <div className="flex justify-between items-center">
                <div>
                  <h5 className="font-label-md text-[14px] font-semibold text-on-surface">Analisis AI Mingguan</h5>
                  <p className="font-body-md text-[16px] text-on-surface-variant">Email</p>
                </div>
                <div className="relative inline-block w-12 align-middle select-none">
                  <input type="checkbox" name="toggle-notif-3" id="toggle-notif-3" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer transition-colors duration-200 ease-in-out" />
                  <label htmlFor="toggle-notif-3" className="toggle-label block overflow-hidden h-6 rounded-full bg-surface-container-high cursor-pointer transition-colors duration-200 ease-in-out"></label>
                </div>
              </div>
            </div>
          </div>

          {/* Tampilan Section */}
          <div className="flex flex-col gap-md">
            <h3 className="font-headline-md text-[24px] font-semibold text-on-surface">Tampilan</h3>
            <div className="bg-surface-container-lowest rounded-2xl border border-surface-container shadow-sm shadow-primary/5 p-md flex flex-col gap-md">
              <div className="flex flex-col gap-sm">
                <h5 className="font-label-md text-[14px] font-semibold text-on-surface">Tema</h5>
                <div className="flex gap-4">
                  <button className="flex-1 py-2 rounded-full border border-primary text-primary font-label-md text-[14px] font-semibold bg-primary-container/20">Sistem</button>
                  <button className="flex-1 py-2 rounded-full border border-outline-variant text-on-surface font-label-md text-[14px] font-semibold hover:bg-surface-container">Terang</button>
                  <button className="flex-1 py-2 rounded-full border border-outline-variant text-on-surface font-label-md text-[14px] font-semibold hover:bg-surface-container">Gelap</button>
                </div>
              </div>
              <div className="w-full h-px bg-surface-container-high"></div>
              <div className="flex flex-col gap-sm">
                <h5 className="font-label-md text-[14px] font-semibold text-on-surface">Ukuran Font</h5>
                <div className="flex items-center gap-4">
                  <span className="text-sm">A</span>
                  <input type="range" min="1" max="3" defaultValue="2" className="w-full h-2 bg-surface-container-high rounded-lg appearance-none cursor-pointer accent-primary" />
                  <span className="text-xl font-bold">A</span>
                </div>
              </div>
              <div className="w-full h-px bg-surface-container-high"></div>
              <div className="flex flex-col gap-sm">
                <h5 className="font-label-md text-[14px] font-semibold text-on-surface">Warna Aksen</h5>
                <div className="flex gap-4">
                  <button className="w-8 h-8 rounded-full bg-primary ring-2 ring-offset-2 ring-primary"></button>
                  <button className="w-8 h-8 rounded-full bg-secondary"></button>
                  <button className="w-8 h-8 rounded-full bg-tertiary"></button>
                  <button className="w-8 h-8 rounded-full bg-[#3b82f6]"></button>
                </div>
              </div>
            </div>
          </div>

          {/* Bantuan Section */}
          <div className="flex flex-col gap-md">
            <h3 className="font-headline-md text-[24px] font-semibold text-on-surface">Bantuan</h3>
            <div className="bg-surface-container-lowest rounded-2xl border border-surface-container shadow-sm shadow-primary/5 flex flex-col">
              <Link href="#" className="p-md flex justify-between items-center border-b border-surface-container-high hover:bg-surface-container-low transition-colors">
                <div className="flex items-center gap-sm">
                  <span className="material-symbols-outlined text-primary">quiz</span>
                  <h5 className="font-label-md text-[14px] font-semibold text-on-surface">Pertanyaan yang Sering Diajukan (FAQ)</h5>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
              </Link>
              <Link href="#" className="p-md flex justify-between items-center border-b border-surface-container-high hover:bg-surface-container-low transition-colors">
                <div className="flex items-center gap-sm">
                  <span className="material-symbols-outlined text-primary">support_agent</span>
                  <h5 className="font-label-md text-[14px] font-semibold text-on-surface">Hubungi Tim Dukungan</h5>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
              </Link>
              <Link href="#" className="p-md flex justify-between items-center hover:bg-surface-container-low transition-colors">
                <div className="flex items-center gap-sm">
                  <span className="material-symbols-outlined text-primary">menu_book</span>
                  <h5 className="font-label-md text-[14px] font-semibold text-on-surface">Panduan & Etika Komunitas</h5>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
              </Link>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="mt-xl pt-lg border-t border-surface-container-highest flex flex-col items-start gap-sm">
            <h4 className="font-body-lg text-[18px] font-semibold text-error">Zona Berbahaya</h4>
            <p className="font-body-md text-[16px] text-on-surface-variant max-w-lg">Menghapus akun akan menghapus semua data jurnal, histori suasana hati, dan pengaturanmu secara permanen. Tindakan ini tidak dapat dibatalkan.</p>
            <button className="mt-2 px-6 py-3 rounded-full bg-error-container text-on-error-container font-label-md text-[14px] font-semibold hover:bg-error hover:text-on-error transition-colors flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">delete_forever</span>
              Hapus Akun
            </button>
          </div>
        </section>
      </main>

      <style dangerouslySetInnerHTML={{__html: `
        .toggle-checkbox:checked {
            right: 0;
            border-color: #674bb5;
        }
        .toggle-checkbox:checked + .toggle-label {
            background-color: #a78bfa;
        }
      `}} />
    </div>
  );
}
