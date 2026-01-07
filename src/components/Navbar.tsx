"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Brain, List } from '@/components/IconsClient';
import { useState, useEffect } from 'react';

type User = { id: string; name?: string; role?: string } | null;

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<User>(null);
  useEffect(() => {
    fetch('/api/session')
      .then(res => res.json())
      .then(data => setUser(data?.user ?? null))
      .catch(() => setUser(null));
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '/' },
    { name: 'Cari Psikolog', href: '/psychologists' },
    { name: 'Cara Kerja', href: '/#cara-kerja' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && pathname !== '/') return false;
    return pathname.startsWith(path);
  };

  return (
    <nav className="fixed top-0 w-full h-[80px] z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="container mx-auto h-full flex justify-between items-center px-6">
        <Link href="/" className="text-2xl font-extrabold text-primary-600 flex items-center gap-2 font-heading">
          <Brain weight="fill" size={32} />
          Berbinar
        </Link>

        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`font-medium transition-colors ${isActive(link.href) ? 'text-primary-600' : 'text-slate-600 hover:text-primary-600'}`}
            >
              {link.name}
            </Link>
          ))}
          {user ? (
            <>
              <Link href={user.role === 'PSYCHOLOGIST' ? '/dashboard/psychologist' : '/dashboard/client'} className="font-medium text-slate-700 hover:text-primary-600 transition-colors">
                {user.name ?? 'Dashboard'}
              </Link>
            </>
          ) : (
            <>
              <Link href="/login" className="font-medium text-slate-600 hover:text-primary-600 transition-colors">
                Masuk
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center justify-center px-6 py-2.5 font-semibold text-white bg-gradient-to-br from-primary-600 to-primary-500 rounded-full hover:translate-y-[-2px] hover:shadow-lg hover:brightness-110 transition-all shadow-md shadow-primary-500/20"
              >
                Daftar Sekarang
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-slate-700 p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <List size={24} />
        </button>
      </div>

      {/* Mobile Menu (Simple implementation) */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-[80px] left-0 w-full bg-white border-b border-slate-200 p-4 shadow-lg flex flex-col gap-4">
           {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="block font-medium text-slate-600 py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="h-px bg-slate-100 my-2"></div>
          {user ? (
            <Link href={user.role === 'PSYCHOLOGIST' ? '/dashboard/psychologist' : '/dashboard/client'} className="block font-medium text-slate-600 py-2">
              {user.name ?? 'Dashboard'}
            </Link>
          ) : (
            <>
              <Link href="/login" className="block font-medium text-slate-600 py-2">Masuk</Link>
              <Link href="/register" className="block font-bold text-primary-600 py-2">Daftar Sekarang</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

// (session fetched via client-side effect above)
