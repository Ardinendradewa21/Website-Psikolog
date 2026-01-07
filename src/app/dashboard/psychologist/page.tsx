"use client";
import Sidebar from '@/components/Sidebar';
import { User, CalendarCheck, Wallet, Clock } from '@/components/IconsClient';
import { FadeIn, ScaleIn } from '@/components/Animations';

export default function PsychologistDashboard() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar role="psychologist" />

      <main className="flex-1 p-8 ml-64">
        {/* Header */}
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 font-heading">Selamat Pagi, Dok! ☀️</h1>
            <p className="text-slate-500">Siap membantu klien hari ini?</p>
          </div>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-3 bg-white py-2 px-4 rounded-full border border-slate-200 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 overflow-hidden">
                   <User weight="fill" size={32} />
                </div>
                <span className="font-bold text-sm text-slate-700">Dra. Rina Situmorang</span>
             </div>
          </div>
        </header>

         {/* Stats Grid */}
         <div className="grid grid-cols-4 gap-6 mb-10">
          {[
            { label: 'Booking Masuk', value: '8', icon: CalendarCheck, color: 'bg-orange-100 text-orange-600' },
            { label: 'Total Pasien', value: '45', icon: User, color: 'bg-blue-100 text-blue-600' },
            { label: 'Jam Konsultasi', value: '120h', icon: Clock, color: 'bg-purple-100 text-purple-600' },
            { label: 'Pendapatan', value: 'Rp 450k', icon: Wallet, color: 'bg-green-100 text-green-600' },
          ].map((stat, i) => (
             <ScaleIn key={i} delay={i * 0.1}>
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}>
                       <stat.icon size={24} weight="fill" />
                    </div>
                     <span className="text-xs font-bold text-green-500 bg-green-50 px-2 py-1 rounded-full">+12%</span>
                </div>
                <div>
                   <p className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</p>
                   <p className="text-sm font-bold text-slate-500">{stat.label}</p>
                </div>
              </div>
             </ScaleIn>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-8">
            {/* Incoming Requests */}
            <div className="col-span-2 space-y-8">
                <FadeIn delay={0.2}>
                   <h3 className="text-xl font-bold text-slate-900 font-heading mb-4">Permintaan Konsultasi</h3>
                   <div className="space-y-4">
                      {[1, 2].map((_, i) => (
                         <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
                            <div className="flex items-center gap-4">
                               <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                                  <User weight="fill" size={24} />
                               </div>
                               <div>
                                  <h4 className="font-bold text-slate-900">Ahmad Fauzi</h4>
                                  <p className="text-sm text-slate-500">Keluhan: Kecemasan Berlebih</p>
                                  <div className="flex gap-2 mt-1">
                                     <span className="text-xs bg-slate-100 px-2 py-1 rounded font-medium text-slate-600">Kamis, 8 Des</span>
                                     <span className="text-xs bg-slate-100 px-2 py-1 rounded font-medium text-slate-600">14:00 WIB</span>
                                  </div>
                               </div>
                            </div>
                            <div className="flex gap-3">
                               <button className="px-4 py-2 border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 text-sm">Detail</button>
                               <button className="px-4 py-2 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-700 shadow-lg shadow-primary-500/20 text-sm">Terima</button>
                            </div>
                         </div>
                      ))}
                   </div>
                </FadeIn>

                <FadeIn delay={0.3}>
                   <h3 className="text-xl font-bold text-slate-900 font-heading mb-4">Jadwal Hari Ini</h3>
                   <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                       <div className="relative pl-8 border-l-2 border-slate-100 space-y-8">
                          {[
                             { time: '09:00', name: 'Siti Aminah', status: 'Selesai', color: 'bg-green-100 text-green-700' },
                             { time: '11:00', name: 'Budi Pratama', status: 'Berlangsung', color: 'bg-blue-100 text-blue-700' },
                             { time: '14:00', name: 'Dewi Sartika', status: 'Akan Datang', color: 'bg-slate-100 text-slate-600' },
                          ].map((item, i) => (
                             <div key={i} className="relative">
                                <span className={`absolute -left-[41px] w-5 h-5 rounded-full border-4 border-white ${i === 1 ? 'bg-primary-500 ring-4 ring-primary-100' : 'bg-slate-300'}`}></span>
                                <div className="flex items-start justify-between">
                                   <div>
                                      <p className="text-sm font-bold text-slate-500 mb-1">{item.time}</p>
                                      <h4 className="font-bold text-slate-900 text-lg">{item.name}</h4>
                                      <p className="text-sm text-slate-500">Video Call Session</p>
                                   </div>
                                   <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.color}`}>{item.status}</span>
                                </div>
                             </div>
                          ))}
                       </div>
                   </div>
                </FadeIn>
            </div>

            {/* Availability Quick Toggle */}
            <FadeIn delay={0.4}>
               <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm sticky top-8">
                  <h3 className="text-lg font-bold text-slate-900 font-heading mb-6">Status Ketersediaan</h3>

                  <div className="space-y-4 mb-8">
                     <label className="flex items-center justify-between p-4 bg-slate-50 rounded-xl cursor-pointer">
                        <span className="font-bold text-slate-700">Online Consultation</span>
                        <div className="w-12 h-6 bg-primary-600 rounded-full relative">
                           <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                        </div>
                     </label>
                     <label className="flex items-center justify-between p-4 bg-slate-50 rounded-xl cursor-pointer">
                        <span className="font-bold text-slate-400">Offline Visit</span>
                        <div className="w-12 h-6 bg-slate-300 rounded-full relative">
                           <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                        </div>
                     </label>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 font-heading mb-4">Catatan Pribadi</h3>
                  <textarea
                     className="w-full h-32 p-4 bg-yellow-50 border-none rounded-xl text-slate-700 placeholder-slate-400 focus:ring-2 focus:ring-yellow-200 resize-none font-medium text-sm"
                     placeholder="Tulis catatan untuk hari ini..."
                  ></textarea>
               </div>
            </FadeIn>
        </div>
      </main>
    </div>
  );
}
