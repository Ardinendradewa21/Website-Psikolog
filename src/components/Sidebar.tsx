"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Brain, SquaresFour, CalendarBlank, Users, ChatDots, Gear, SignOut } from '@/components/IconsClient';

export default function Sidebar({ role }: { role: 'client' | 'psychologist' }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = async () => {
    // Import signOut dynamically to avoid importing next-auth/react at module-eval time
    const { signOut } = await import('next-auth/react');
    await signOut({ callbackUrl: '/login' });
    router.push('/login');
  };

  const clientLinks = [
    { name: 'Dashboard', href: '/dashboard/client', icon: SquaresFour },
    { name: 'Jadwal Saya', href: '/dashboard/client/schedule', icon: CalendarBlank },
    { name: 'Konsultasi', href: '/dashboard/client/consultations', icon: Users },
    { name: 'Chat', href: '/dashboard/client/chat', icon: ChatDots },
  ];

  const psychologistLinks = [
    { name: 'Overview', href: '/dashboard/psychologist', icon: SquaresFour },
    { name: 'Kelola Jadwal', href: '/dashboard/psychologist/schedule', icon: CalendarBlank },
    { name: 'Pasien Saya', href: '/dashboard/psychologist/patients', icon: Users },
    { name: 'Laporan', href: '/dashboard/psychologist/reports', icon: ChatDots },
  ];

  const links = role === 'client' ? clientLinks : psychologistLinks;

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-slate-200 z-40 hidden lg:flex flex-col">
      <div className="p-8">
        <Link href="/" className="text-2xl font-extrabold text-primary-600 flex items-center gap-2 font-heading">
          <Brain weight="fill" size={32} />
          Berbinar
        </Link>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {links.map((link) => {
           const isActive = pathname === link.href;
           return (
            <Link
              key={link.name}
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
                isActive
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 icon-animate-hover'
              }`}
            >
              <link.icon size={20} weight={isActive ? "fill" : "bold"} className={isActive ? "text-primary-600" : ""} />
              {link.name}
            </Link>
           );
        })}
      </nav>

      <div className="p-4 border-t border-slate-100 space-y-2">
         <Link href="/settings" className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-colors">
            <Gear size={20} weight="bold" />
            Pengaturan
         </Link>
        <button onClick={handleSignOut} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-red-500 hover:bg-red-50 transition-colors">
          <SignOut size={20} weight="bold" />
          Keluar
        </button>
      </div>
    </aside>
  );
}
