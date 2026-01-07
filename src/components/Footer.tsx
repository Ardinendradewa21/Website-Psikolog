"use client";
import Link from 'next/link';
import { Brain, InstagramLogo, TwitterLogo, LinkedinLogo } from '@/components/IconsClient';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2 lg:col-span-1">
            <Link href="/" className="text-2xl font-bold text-white mb-6 inline-flex gap-2 items-center font-heading">
              <Brain weight="fill" className="text-primary-400" size={32} />
              Berbinar
            </Link>
            <p className="text-slate-400 mb-8 max-w-xs leading-relaxed">
              Platform kesehatan mental yang siap menemanimu bertumbuh menjadi versi terbaik dirimu.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><InstagramLogo weight="fill" size={24} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><TwitterLogo weight="fill" size={24} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><LinkedinLogo weight="fill" size={24} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 font-heading">Layanan</h4>
            <ul className="flex flex-col gap-3">
              <li><Link href="#" className="text-slate-400 hover:text-primary-400 transition-colors">Konsultasi Online</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-primary-400 transition-colors">Konsultasi Offline</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-primary-400 transition-colors">Tes Psikologi</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-primary-400 transition-colors">Webinar</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 font-heading">Perusahaan</h4>
             <ul className="flex flex-col gap-3">
              <li><Link href="#" className="text-slate-400 hover:text-primary-400 transition-colors">Tentang Kami</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-primary-400 transition-colors">Karir</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-primary-400 transition-colors">Blog</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-primary-400 transition-colors">Kontak</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 font-heading">Dukungan</h4>
             <ul className="flex flex-col gap-3">
              <li><Link href="#" className="text-slate-400 hover:text-primary-400 transition-colors">Bantuan</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-primary-400 transition-colors">Syarat & Ketentuan</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-primary-400 transition-colors">Kebijakan Privasi</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} PT Berbinar Insightful Indonesia. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
