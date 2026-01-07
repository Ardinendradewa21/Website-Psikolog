"use client";
import Sidebar from '@/components/Sidebar';
import Link from 'next/link';
import { User, Calendar, Clock, CheckCircle, Chat } from '@/components/IconsClient';
import { FadeIn, ScaleIn } from '@/components/Animations';
import React from 'react';

// Tipe data props yang diterima
interface UpcomingSession {
  status?: string;
  date?: string | Date;
  timeSlot?: string;
  psychologist?: { user: { name: string } };
}

interface ConsultationHistoryItem {
  psychologist: { user: { name: string } };
  date: string | Date;
  status: string;
}

interface DashboardContentProps {
  userName: string;
  completedSessions: number;
  upcomingSessionsCount: number;
  totalHours: number;
  upcomingSession: UpcomingSession | null;
  consultationHistory: ConsultationHistoryItem[];
  assignedPsychologist?: { id?: string; user?: { name?: string } } | null;
}

export default function DashboardContent({
  userName,
  completedSessions,
  upcomingSessionsCount,
  totalHours,
  upcomingSession,
  consultationHistory
  , assignedPsychologist
}: DashboardContentProps) {
  // Use server-provided props (data fetched on server via Prisma)

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar role="client" />

      <main className="flex-1 p-8 ml-64">
        {/* Header */}
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 font-heading">Halo, {userName}! 👋</h1>
            <p className="text-slate-500">Selamat datang kembali di dashboard kesehatan mentalmu.</p>
          </div>
          <div className="flex items-center gap-4">
             {assignedPsychologist ? (
               <Link href={`/dashboard/client/chat?psychologistId=${assignedPsychologist.id}`}>
                 <button className="w-10 h-10 bg-white rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:text-primary-600 transition-colors shadow-sm">
                   <Chat size={20} weight="bold" />
                 </button>
               </Link>
             ) : (
               <button title="Belum ada psikolog ditugaskan" className="w-10 h-10 bg-white rounded-full border border-slate-200 flex items-center justify-center text-slate-300 transition-colors shadow-sm" disabled>
                 <Chat size={20} weight="bold" />
               </button>
             )}
             <div className="flex items-center gap-3 bg-white py-2 px-4 rounded-full border border-slate-200 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-500">
                   <User weight="fill" />
                </div>
                <span className="font-bold text-sm text-slate-700">{userName}</span>
             </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-6 mb-10">
          <ScaleIn delay={0}>
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-green-100 text-green-600">
                <CheckCircle size={24} weight="fill" />
            </div>
            <div>
                <p className="text-sm font-bold text-slate-500">Sesi Selesai</p>
                <p className="text-2xl font-bold text-slate-900">{completedSessions}</p>
            </div>
            </div>
          </ScaleIn>
          <ScaleIn delay={0.1}>
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-100 text-blue-600">
                <Calendar size={24} weight="fill" />
            </div>
            <div>
                <p className="text-sm font-bold text-slate-500">Sesi Akan Datang</p>
                <p className="text-2xl font-bold text-slate-900">{upcomingSessionsCount}</p>
            </div>
            </div>
          </ScaleIn>
          <ScaleIn delay={0.2}>
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-purple-100 text-purple-600">
                <Clock size={24} weight="fill" />
            </div>
            <div>
                <p className="text-sm font-bold text-slate-500">Total Jam</p>
                <p className="text-2xl font-bold text-slate-900">{totalHours} Jam</p>
            </div>
            </div>
          </ScaleIn>
        </div>

        <div className="grid grid-cols-3 gap-8 h-full items-start">
           {/* Upcoming Session */}
           <FadeIn className="col-span-2">
              <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm mb-8">
                 <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-slate-900 font-heading">Sesi Akan Datang</h3>
                    {upcomingSession && (
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                        upcomingSession.status === 'CONFIRMED'
                        ? 'bg-primary-50 text-primary-700 border-primary-100'
                        : 'bg-yellow-50 text-yellow-700 border-yellow-100'
                      }`}>
                        {upcomingSession.status}
                      </span>
                    )}
                 </div>

                   {upcomingSession ? (
                    <>
                        <div className="flex items-start gap-6">
                            <div className="bg-slate-100 w-24 h-24 rounded-2xl flex items-center justify-center text-slate-300">
                                <User weight="fill" size={48} />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-slate-900 mb-1">{upcomingSession?.psychologist?.user.name ?? 'Psikolog'}</h4>
                                <p className="text-slate-500 text-sm mb-4">Psikolog Klinis</p>

                                <div className="flex gap-4">
                                    <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100">
                                        <Calendar weight="fill" className="text-primary-500" />
                                        <span className="font-semibold">{upcomingSession?.date ? new Date(upcomingSession.date).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' }) : '-'}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100">
                                        <Clock weight="fill" className="text-primary-500" />
                                        <span className="font-semibold">{upcomingSession?.timeSlot ?? '-'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="border-t border-slate-100 mt-6 pt-6 flex justify-end gap-4">
                            <button className="px-6 py-2.5 bg-white border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-colors">Reschedule</button>
                            <button className="px-6 py-2.5 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-700 transition-colors shadow-lg shadow-primary-500/20">Masuk Meeting Room</button>
                        </div>
                    </>
                     ) : (
                    <div className="text-center py-12 text-slate-500">
                        <p className="mb-4">Belum ada jadwal sesi konsultasi.</p>
                        <Link href="/psychologists" className="text-primary-600 font-bold hover:underline">Cari Psikolog</Link>
                    </div>
                 )}
              </div>

               {/* History */}
               <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                  <h3 className="text-xl font-bold text-slate-900 font-heading mb-6">Riwayat Konsultasi</h3>
                      {consultationHistory.length > 0 ? (
                        consultationHistory.map((booking, i) => (
                        <div key={i} className="flex items-center justify-between py-4 border-b border-slate-50 last:border-0 hover:bg-slate-50 px-4 -mx-4 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                                <User weight="fill" size={20} />
                                </div>
                                <div>
                                <p className="font-bold text-slate-900 text-sm">{booking.psychologist.user.name}</p>
                                <p className="text-xs text-slate-500">{new Date(booking.date).toLocaleDateString()}</p>
                                </div>
                            </div>
                            <span className={`text-xs font-bold px-2 py-1 rounded-full ${booking.status === 'COMPLETED' ? 'bg-green-500 text-white' : 'bg-red-100 text-red-600'}`}>
                                {booking.status === 'COMPLETED' ? 'Selesai' : 'Batal'}
                            </span>
                        </div>
                      ))
                  ) : (
                      <p className="text-slate-500 text-sm text-center py-4">Belum ada riwayat.</p>
                  )}
               </div>
           </FadeIn>

           {/* Sidebar Right */}
            <FadeIn delay={0.2} className="col-span-1">
              {assignedPsychologist && (
               <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm mb-6">
                 <h4 className="text-sm text-slate-500">Psikolog Saya</h4>
                 <div className="flex items-center justify-between mt-3">
                   <div>
                    <p className="font-bold text-slate-900">{assignedPsychologist.user?.name ?? 'Psikolog'}</p>
                    <p className="text-xs text-slate-400">Tugas saat ini</p>
                   </div>
                   <Link href={`/dashboard/client/chat?psychologistId=${assignedPsychologist.id}`} className="px-3 py-2 bg-primary-600 text-white rounded-lg font-bold text-sm">Chat</Link>
                 </div>
               </div>
              )}

              <div className="bg-primary-900 text-white rounded-3xl p-8 relative overflow-hidden mb-6">
                 <div className="relative z-10">
                    <h3 className="text-xl font-bold mb-2 font-heading">Mood Tracker</h3>
                    <p className="text-primary-200 text-sm mb-6">Bagaimana perasaanmu hari ini?</p>

                    <div className="grid grid-cols-5 gap-2">
                       {['😢', '😟', '😐', '🙂', '😄'].map(emoji => (
                          <button key={emoji} className="aspect-square rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-2xl transition-colors border border-white/5">
                             {emoji}
                          </button>
                       ))}
                    </div>
                 </div>
                 {/* Decorative */}
                 <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500 rounded-full blur-3xl opacity-20"></div>
                 <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary-500 rounded-full blur-3xl opacity-20"></div>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
                 <h3 className="text-lg font-bold text-slate-900 mb-4 font-heading">Artikel Untukmu</h3>
                 <div className="space-y-4">
                    {[
                       'Cara Mengatasi Kecemasan di Tempat Kerja',
                       'Pentingnya Tidur Berkualitas untuk Kesehatan Mental',
                       'Membangun Hubungan yang Sehat'
                    ].map((title, i) => (
                       <a href="#" key={i} className="block group">
                          <p className="font-bold text-slate-800 text-sm group-hover:text-primary-600 transition-colors mb-1 line-clamp-2">{title}</p>
                          <span className="text-xs text-slate-400">5 menit baca</span>
                       </a>
                    ))}
                 </div>
              </div>
           </FadeIn>
        </div>
      </main>
    </div>
  );
}
