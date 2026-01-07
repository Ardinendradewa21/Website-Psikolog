"use client";
import React from 'react';
import { useRouter } from 'next/navigation';

export default function BookingItem({ booking }: { booking: any }) {
  const router = useRouter();

  const handleCancel = async () => {
    if (!confirm('Batalkan booking ini?')) return;
    try {
      const res = await fetch(`/api/bookings/${booking.id}`, { method: 'DELETE' });
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: 'Unknown' }));
        alert('Gagal membatalkan: ' + (err?.error || res.statusText));
        return;
      }
      router.refresh();
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e);
      alert('Terjadi kesalahan saat membatalkan.');
    }
  };

  const handleReschedule = async () => {
    const newDate = prompt('Masukkan tanggal baru (YYYY-MM-DD)', '');
    if (!newDate) return;
    const newTime = prompt('Masukkan waktu baru (HH:MM)', booking.timeSlot || '16:00');
    if (!newTime) return;

    // Build ISO date string
    const iso = new Date(newDate + 'T' + newTime + ':00').toISOString();

    try {
      const res = await fetch(`/api/bookings/${booking.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date: iso, timeSlot: newTime })
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: 'Unknown' }));
        alert('Gagal reschedule: ' + (err?.error || res.statusText));
        return;
      }

      router.refresh();
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e);
      alert('Terjadi kesalahan saat reschedule.');
    }
  };

  return (
    <div className="bg-white p-4 rounded-xl border border-slate-100 flex justify-between items-center">
      <div>
        <p className="font-bold">{booking.psychologist?.user?.name ?? 'Psikolog'}</p>
        <p className="text-sm text-slate-500">{new Date(booking.date).toLocaleString('id-ID')}</p>
      </div>
      <div className="text-right flex flex-col items-end gap-2">
        <p className="font-bold">{booking.timeSlot}</p>
        <p className="text-sm text-slate-500">{booking.status}</p>
        <div className="flex items-center gap-2">
          {booking.status !== 'CANCELLED' && (
            <>
              <button onClick={handleReschedule} className="mt-2 px-3 py-1 rounded-lg bg-primary-50 text-primary-600 font-bold">Reschedule</button>
              <button onClick={handleCancel} className="mt-2 px-3 py-1 rounded-lg bg-red-100 text-red-600 font-bold">Batal</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
