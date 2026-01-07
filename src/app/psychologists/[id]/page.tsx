"use client";
import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { User, Star, Briefcase, IdentificationCard, CaretLeft, CaretRight } from '@/components/IconsClient';
import { useParams, useRouter } from 'next/navigation';
import { psychologists } from '@/lib/psychologists';

export default function PsychologistDetail() {
  const params = useParams();
  const rawId = Array.isArray(params?.id) ? params?.id[0] : params?.id;
  const id = rawId ? parseInt(rawId as string, 10) : null;
  const psikolog = id ? psychologists.find(p => p.id === id) : null;
  const [selectedDate, setSelectedDate] = useState<number | null>(8);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetch('/api/session')
      .then(res => res.json())
      .then(data => setIsLoggedIn(!!data?.user))
      .catch(() => setIsLoggedIn(false));
  }, []);

  if (!psikolog) {
    return (
      <main className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="pt-[120px] container mx-auto px-6">
          <p className="text-lg text-slate-600">Psikolog tidak ditemukan.</p>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="pt-[120px] pb-24 container mx-auto px-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-primary-600">Beranda</Link>
          <CaretRight weight="bold" size={12} />
          <Link href="/psychologists" className="hover:text-primary-600">Cari Psikolog</Link>
          <CaretRight weight="bold" size={12} />
          <span className="text-slate-900 font-bold">{psikolog.name}</span>
        </div>

        <div className="grid lg:grid-cols-[2fr_1fr] gap-12 items-start">

          {/* Main Content */}
          <div className="space-y-8">

            {/* Profile Card */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col md:flex-row gap-8 items-start">
                  <div className="w-32 h-32 bg-slate-100 rounded-2xl flex items-center justify-center flex-shrink-0 text-slate-300">
                <User weight="fill" size={64} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h1 className="text-2xl font-bold text-slate-900 mb-1 font-heading">{psikolog.name}</h1>
                    <p className="text-primary-600 font-bold">{psikolog.role}</p>
                  </div>
                  <div className="flex items-center gap-1 bg-yellow-50 text-yellow-700 px-3 py-1.5 rounded-lg border border-yellow-100 font-bold text-sm">
                    <Star weight="fill" className="text-yellow-500" /> {psikolog.rating}
                  </div>
                </div>
                <p className="text-slate-600 mb-6 italic">{psikolog.bio}</p>
                <div className="flex flex-wrap gap-6 text-sm text-slate-500">
                  <div className="flex items-center gap-2">
                    <Briefcase weight="fill" className="text-primary-500" size={18} />
                    <span>{psikolog.experience} Pengalaman</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <IdentificationCard weight="fill" className="text-primary-500" size={18} />
                    <span>SIPP: {psikolog.sipp}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-slate-200">
              <div className="flex gap-8">
                <button className="pb-4 border-b-2 border-primary-600 font-bold text-primary-600">Tentang</button>
                <button className="pb-4 border-b-2 border-transparent text-slate-500 font-medium hover:text-slate-800 transition-colors">Ulasan (124)</button>
              </div>
            </div>

            {/* Info */}
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-3 font-heading">Latar Belakang</h3>
                <p className="text-slate-600 leading-relaxed">
                  Dra. Rina adalah psikolog klinis yang berpengalaman menangani kasus kecemasan, depresi, dan trauma pada orang dewasa. Beliau lulusan Magister Profesi Psikologi Universitas Indonesia dan telah berpraktik selama lebih dari 8 tahun.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-3 font-heading">Spesialisasi</h3>
                <div className="flex flex-wrap gap-2">
                  {['Kecemasan (Anxiety)', 'Depresi', 'Trauma Healing', 'Manajemen Stress'].map(tag => (
                    <span key={tag} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium border border-slate-200">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Calendar */}
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 mb-6 font-heading">Jadwal Tersedia</h3>

              <div className="flex justify-between items-center mb-6">
                <h4 className="font-bold text-slate-700">Desember 2024</h4>
                <div className="flex gap-2">
                  <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-500"><CaretLeft weight="bold" /></button>
                  <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-500"><CaretRight weight="bold" /></button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-2 mb-8 text-center">
                 {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map(day => (
                   <div key={day} className="text-xs font-bold text-slate-400 uppercase">{day}</div>
                 ))}

                 {[26,27,28].map(d => (
                    <div key={d} className="p-3 text-slate-300 rounded-xl cursor-not-allowed">{d}</div>
                 ))}
                 {[1,2,3,4,5,6,7].map(d => (
                   <div
                      key={d}
                      className={`p-3 rounded-xl cursor-pointer font-medium transition-all ${selectedDate === d ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30' : 'hover:bg-primary-50 text-slate-700'}`}
                      onClick={() => setSelectedDate(d)}
                    >
                      {d}
                   </div>
                 ))}
                  <div
                      className={`p-3 rounded-xl cursor-pointer font-medium transition-all ${selectedDate === 8 ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30' : 'hover:bg-primary-50 text-slate-700'}`}
                      onClick={() => setSelectedDate(8)}
                    >
                      8
                   </div>
                 {[9,10,11].map(d => (
                   <div key={d} className="p-3 hover:bg-primary-50 text-slate-700 rounded-xl cursor-pointer font-medium transition-all">{d}</div>
                 ))}
              </div>

              <h4 className="font-bold text-slate-900 mb-4">Pilih Jam (Kamis, 8 Des 2024)</h4>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                 {['09:00', '10:00', '13:00', '14:00', '16:00'].map(time => (
                   <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-2.5 px-2 rounded-xl border text-sm font-semibold transition-all ${selectedTime === time
                      ? 'border-primary-600 bg-primary-600 text-white shadow-md'
                      : 'border-slate-200 text-slate-600 hover:border-primary-400 hover:text-primary-600'}`}
                   >
                     {time}
                   </button>
                 ))}
                 <button disabled className="py-2.5 px-2 rounded-xl border border-slate-100 bg-slate-50 text-slate-300 text-sm font-semibold cursor-not-allowed">
                   11:00
                 </button>
              </div>
            </div>

          </div>

          {/* Booking Summary Sidebar */}
          <div className="sticky top-[100px]">
             <div className="bg-white rounded-3xl p-6 border-2 border-primary-100 shadow-lg shadow-primary-100/50">
               <h3 className="text-xl font-bold text-slate-900 mb-6 font-heading">Ringkasan Booking</h3>

               <div className="space-y-4 mb-6">
                   <div className="pb-4 border-b border-slate-100">
                     <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-semibold">Psikolog</p>
                     <p className="font-bold text-slate-900">{psikolog.name}</p>
                   </div>

                 <div className="pb-4 border-b border-slate-100">
                   <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-semibold">Waktu</p>
                   <p className="font-bold text-slate-900">Kamis, 8 Des 2024</p>
                   {selectedTime ? (
                     <p className="font-bold text-primary-600">{selectedTime} - {parseInt(selectedTime) + 1}:00 WIB</p>
                   ) : (
                     <p className="text-sm text-slate-400 italic">Pilih jam terlebih dahulu</p>
                   )}
                 </div>

                 <div>
                    <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-semibold">Total Biaya</p>
                    <p className="text-3xl font-bold text-primary-600 tracking-tight">Rp 150.000</p>
                 </div>
               </div>

               {isLoggedIn ? (
                 <Link
                  href={`/booking?id=${psikolog.id}`}
                  className={`w-full py-4 rounded-xl font-bold flex items-center justify-center transition-all ${
                    selectedTime
                    ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg shadow-primary-500/30 hover:scale-[1.02]'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                 >
                   Lanjut ke Pembayaran
                 </Link>
               ) : (
                 <button onClick={() => router.push('/login')} className="w-full py-4 rounded-xl font-bold bg-primary-600 text-white">
                   Masuk untuk Melakukan Booking
                 </button>
               )}
             </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
