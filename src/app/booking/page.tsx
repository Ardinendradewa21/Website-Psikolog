"use client";
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CaretLeft } from '@/components/IconsClient';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import psychologists from '@/lib/psychologists';

type Psychologist = (typeof psychologists)[number];

type BookingResult = {
  psychologistSipp?: string;
  date?: string;
  timeSlot?: string;
  totalAmount?: number | string;
};

export default function Booking() {
  const searchParams = useSearchParams();
  const idParam = searchParams?.get('id');
  const psikolog: Psychologist | null = idParam ? psychologists.find(p => p.id === parseInt(idParam, 10)) ?? null : null;
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    const d = new Date();
    return d.toISOString().split('T')[0];
  });
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [bookingResult, setBookingResult] = useState<BookingResult | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const formatCurrency = (value: number | string | undefined) => {
    const n = value === undefined ? 0 : (typeof value === 'string' ? Number(String(value).replace(/[^0-9]/g, '')) : Number(value));
    if (!n || Number.isNaN(n)) return '0';
    return new Intl.NumberFormat('id-ID').format(n);
  };

  const handlePay = async () => {
    try {
      if (!psikolog) {
        alert('Tidak ada psikolog yang dipilih. Kembali ke halaman psikolog.');
        router.push('/psychologists');
        return;
      }

      const sippValue = psikolog?.sipp ?? null;
      if (!sippValue) {
        // eslint-disable-next-line no-console
        console.error('Selected psychologist does not have a SIPP value', psikolog);
        alert('Psikolog yang dipilih tidak memiliki nomor SIPP yang valid. Silakan pilih psikolog lain.');
        router.push('/psychologists');
        return;
      }

      // derive numeric amount from psychologist price if available (e.g. "150.000")
      const rawPrice = psikolog?.price ?? '0';
      const numericPrice = Number(String(rawPrice).replace(/[^0-9]/g, '')) || 0;
      const payload = {
        psychologistSipp: String(sippValue),
        psychologistName: psikolog?.name ?? null,
        date: selectedDate ?? new Date().toISOString(),
        timeSlot: selectedTime ?? '16:00',
        totalAmount: Number(numericPrice)
      };

      // debug log
      // eslint-disable-next-line no-console
      console.log('Booking payload:', payload);

      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: 'Unknown' }));
        // eslint-disable-next-line no-console
        console.error('Booking failed', err);
        alert('Gagal membuat booking: ' + (err?.error || res.statusText));
        return;
      }

      // success — build booking result, persist locally and refresh server data
      const json = await res.json().catch(() => null);
      const resultObj: BookingResult = (json && typeof json === 'object') ? json : { psychologistSipp: payload.psychologistSipp, date: payload.date, timeSlot: payload.timeSlot, totalAmount: payload.totalAmount };
      setBookingResult(resultObj);
      try {
        localStorage.setItem('lastBooking', JSON.stringify(resultObj));
      } catch (err) {
        // ignore storage errors
      }
      // refresh server data so dashboard will show latest booking when visited
      try { router.refresh(); } catch (e) { /* ignore */ }
      setShowConfirmation(true);
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e);
      alert('Terjadi kesalahan saat memproses pembayaran.');
    }
  };
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="pt-[100px] pb-24 container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <Link href={psikolog ? `/psychologists/${psikolog.id}` : '/psychologists'} className="inline-flex items-center gap-2 text-slate-500 hover:text-primary-600 mb-6 font-medium">
            <CaretLeft weight="bold" /> Kembali ke Detail
          </Link>

          <h1 className="text-3xl font-bold text-slate-900 mb-8 font-heading">Konfirmasi Booking</h1>

          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm mb-8">
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-sm">1</span>
              Detail Konsultasi
            </h2>

            <div className="grid md:grid-cols-2 gap-8 mb-6">
              <div>
                <p className="text-sm text-slate-500 mb-1">Psikolog</p>
                <p className="font-bold text-slate-900 text-lg">{psikolog ? psikolog.name : 'Dra. Rina Situmorang, M.Psi'}</p>
                <p className="text-primary-600 text-sm">{psikolog ? psikolog.role : 'Psikolog Klinis Dewasa'}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1">Jadwal</p>
                <p className="font-bold text-slate-900 text-lg">Kamis, 8 Desember 2024</p>
                <p className="text-slate-600">16:00 - 17:00 WIB</p>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
               <div className="flex justify-between items-center mb-2">
                 <span className="text-slate-600">Biaya Sesi (60 Menit)</span>
                 <span className="font-bold text-slate-900">Rp {formatCurrency(psikolog?.price)}</span>
               </div>
               <div className="flex justify-between items-center mb-2">
                 <span className="text-slate-600">Biaya Admin</span>
                 <span className="font-bold text-slate-900">Rp 5.000</span>
               </div>
               <div className="border-t border-slate-200 my-3"></div>
               <div className="flex justify-between items-center text-lg">
                 <span className="font-bold text-slate-900">Total Pembayaran</span>
                 <span className="font-bold text-primary-600">Rp {formatCurrency(psikolog?.price)}</span>
               </div>
            </div>
          </div>

          {/* Interactive Summary: date & time selection */}
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm mb-8">
            <h3 className="text-lg font-bold mb-4">Ringkasan Booking</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm text-slate-500 mb-2">Pilih Tanggal</label>
                <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="w-full p-3 rounded-xl border border-slate-200" />
              </div>
              <div>
                <label className="block text-sm text-slate-500 mb-2">Pilih Jam</label>
                <div className="grid grid-cols-3 gap-2">
                  {['09:00','11:00','13:00','14:00','16:00'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSelectedTime(t)}
                      className={`py-2 rounded-xl border text-sm font-semibold ${selectedTime === t ? 'border-primary-600 bg-primary-600 text-white' : 'border-slate-200 text-slate-600 hover:border-primary-400 hover:text-primary-600'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-slate-500">Psikolog</span>
                <span className="font-semibold">{psikolog ? psikolog.name : '-'}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-slate-500">Tanggal</span>
                <span className="font-semibold">{selectedDate ? new Date(selectedDate).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' }) : '-'}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-slate-500">Jam</span>
                <span className="font-semibold">{selectedTime ?? '-'}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500">Total</span>
                <span className="font-bold text-primary-600">Rp {formatCurrency(psikolog?.price)}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm mb-8">
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-sm">2</span>
              Metode Pembayaran
            </h2>

            <div className="space-y-3">
              {['QRIS / GoPay / OVO', 'Transfer Bank BCA', 'Kartu Kredit / Debit'].map((method, i) => (
                <label key={i} className="flex items-center gap-4 p-4 border border-slate-200 rounded-xl cursor-pointer hover:border-primary-500 hover:bg-primary-50 transition-all group">
                   <input type="radio" name="payment" className="w-5 h-5 text-primary-600 border-slate-300 focus:ring-primary-500" defaultChecked={i === 0} />
                   <span className="font-bold text-slate-700 group-hover:text-primary-800">{method}</span>
                </label>
              ))}
            </div>
          </div>

          <button onClick={handlePay} className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-primary-500/20 text-lg">
            Bayar Sekarang
          </button>
        </div>
      </div>
      <Footer />
      {/* Confirmation Modal */}
      {showConfirmation && bookingResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg mx-4">
            <h3 className="text-lg font-bold mb-4">Booking Berhasil</h3>
            <p className="text-sm text-slate-600 mb-4">Pesanan Anda telah dibuat. Rincian:</p>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between"><span className="text-sm text-slate-500">Psikolog</span><span className="font-semibold">{psikolog?.name ?? '-'}</span></div>
              <div className="flex justify-between"><span className="text-sm text-slate-500">Tanggal</span><span className="font-semibold">{bookingResult.date ? new Date(bookingResult.date).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' }) : '-'}</span></div>
              <div className="flex justify-between"><span className="text-sm text-slate-500">Jam</span><span className="font-semibold">{bookingResult.timeSlot ?? '-'}</span></div>
              <div className="flex justify-between"><span className="text-sm text-slate-500">Total</span><span className="font-bold text-primary-600">Rp {formatCurrency(bookingResult.totalAmount ?? psikolog?.price)}</span></div>
            </div>
            <div className="flex gap-3 justify-end">
              <button onClick={() => { setShowConfirmation(false); setBookingResult(null); }} className="px-4 py-2 rounded-xl border">Tutup</button>
              <button onClick={() => router.push('/dashboard/client')} className="px-4 py-2 rounded-xl bg-primary-600 text-white">Lihat Dashboard</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
