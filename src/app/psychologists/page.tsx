import React from 'react';
import Navbar from '@/components/Navbar';
import { auth } from '@/auth';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { MagnifyingGlass, Star, User, CaretLeft, CaretRight, Faders } from '@/components/IconsClient';
import { psychologists } from '@/lib/psychologists';

export default async function PsychologistList() {
  const session = await auth();
  const isLoggedIn = !!session?.user;

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Header */}
      <header className="pt-[120px] pb-12 bg-white border-b border-slate-200">
        <div className="container mx-auto px-6">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 font-heading">Temukan Psikolog Terbaik</h1>
          <p className="text-lg text-slate-600">Pilih psikolog yang sesuai dengan kebutuhan dan preferensimu.</p>
          {!isLoggedIn && (
            <div className="mt-4 p-4 rounded-lg bg-primary-50 border border-primary-100 text-primary-800 flex items-center justify-between">
              <div>
                <p className="font-bold">Masuk untuk mendapatkan pengalaman penuh</p>
                <p className="text-sm">Masuk untuk melihat harga, melakukan booking, dan mengakses dashboard Anda.</p>
              </div>
              <div className="flex gap-3">
                <a href="/login" className="px-4 py-2 bg-white rounded-lg font-bold text-primary-700 border border-primary-100">Masuk</a>
                <a href="/register" className="px-4 py-2 bg-primary-700 text-white rounded-lg font-bold">Daftar</a>
              </div>
            </div>
          )}
        </div>
      </header>

      <div className="container mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-[280px_1fr] gap-12 items-start">

          {/* Sidebar */}
          <aside className="sticky top-[100px] space-y-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <Faders size={20} /> Filter
                </h3>
                <button className="text-sm text-primary-600 font-bold hover:underline">Reset</button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="text-sm font-bold text-slate-900 block mb-2">Nama Psikolog</label>
                  <div className="relative">
                    <MagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      type="text"
                      placeholder="Cari nama..."
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-bold text-slate-900 block mb-2">Spesialisasi</label>
                  <div className="space-y-2">
                    {['Kecemasan', 'Depresi', 'Hubungan', 'Karir', 'Keluarga'].map((item) => (
                      <label key={item} className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
                        <span className="text-slate-600 group-hover:text-primary-600 transition-colors text-sm">{item}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-bold text-slate-900 block mb-2">Gender</label>
                  <div className="space-y-2">
                    {['Laki-laki', 'Perempuan'].map((item) => (
                      <label key={item} className="flex items-center gap-3 cursor-pointer group">
                        <input type="radio" name="gender" className="w-4 h-4 border-slate-300 text-primary-600 focus:ring-primary-500" />
                        <span className="text-slate-600 group-hover:text-primary-600 transition-colors text-sm">{item}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button className="w-full py-3 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl transition-colors shadow-lg shadow-primary-500/20">
                  Terapkan Filter
                </button>
              </div>
            </div>
          </aside>

          {/* Listing */}
          <div>
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
              {psychologists.map((psikolog) => (
                <Link href={`/psychologists/${psikolog.id}`} key={psikolog.id} className="relative bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group">
                  <div className="h-48 bg-slate-100 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center text-slate-300 group-hover:scale-105 transition-transform duration-500">
                      <User weight="fill" size={80} />
                    </div>
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg shadow-sm flex items-center gap-1 text-xs font-bold text-slate-900 border border-slate-100">
                      <Star weight="fill" className="text-warning-500" /> {psikolog.rating}
                    </div>
                  </div>
                  {!isLoggedIn && (
                    <div className="absolute bottom-4 left-4 bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-xs font-semibold">Login untuk booking</div>
                  )}
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="mb-4">
                      <h3 className="font-bold text-slate-900 text-lg mb-1 line-clamp-1 group-hover:text-primary-600 transition-colors font-heading">{psikolog.name}</h3>
                      <p className="text-sm text-slate-500">{psikolog.role}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {psikolog.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium border border-primary-100">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto pt-4 border-t border-slate-50 flex justify-between items-center">
                      <div>
                        <p className="text-xs text-slate-400 mb-0.5">Mulai dari</p>
                        <p className="font-bold text-primary-600">Rp {psikolog.price}</p>
                      </div>
                      <span className="text-sm font-semibold text-primary-600 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                        Profil <CaretRight weight="bold" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center gap-2">
              <button className="w-10 h-10 flex items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-primary-50 hover:text-primary-600 hover:border-primary-200 transition-colors">
                <CaretLeft weight="bold" />
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-full bg-primary-600 text-white font-bold shadow-lg shadow-primary-500/30">1</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-primary-50 hover:text-primary-600 hover:border-primary-200 transition-colors">2</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-primary-50 hover:text-primary-600 hover:border-primary-200 transition-colors">3</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-primary-50 hover:text-primary-600 hover:border-primary-200 transition-colors">
                <CaretRight weight="bold" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
