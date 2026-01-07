"use client";
import Link from 'next/link';
import { Brain, WarningCircle, CheckCircle, CircleNotch } from '@/components/IconsClient';
import { useState } from 'react';
import { registerAction } from '@/app/actions/auth';
import { useRouter } from 'next/navigation';

export default function Register() {
  const [role, setRole] = useState<'CLIENT' | 'PSYCHOLOGIST'>('CLIENT');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    sippNumber: ''
  });
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const router = useRouter();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsPending(true);
    setError(null);
    setSuccess(null);

    const result = await registerAction({
      ...formData,
      role: role
    });

    if (result.error) {
      setError(result.error);
    } else if (result.success) {
      setSuccess(result.success);
      // Optional: Redirect to login after few seconds
      setTimeout(() => {
        router.push('/login');
      }, 2000);
    }

    setIsPending(false);
  }

  return (
    <main className="min-h-screen grid lg:grid-cols-2">
       {/* Left Side - Image/Info (Same style as login but different text) */}
      <div className="hidden lg:flex flex-col justify-between bg-primary-900 text-white p-12 relative overflow-hidden">
        <div className="relative z-10">
          <Link href="/" className="text-2xl font-bold flex items-center gap-2 mb-12 font-heading">
            <Brain weight="fill" className="text-primary-400" size={32} />
            Berbinar
          </Link>
          <h1 className="text-5xl font-bold mb-6 font-heading">Mulai Perjalanan Barumu</h1>
          <p className="text-primary-200 text-xl max-w-md">
            Bergabunglah dengan ribuan orang lainnya yang telah memilih untuk peduli pada kesehatan mental mereka.
          </p>
        </div>
        <div className="relative z-10 text-sm text-primary-400">
           &copy; {new Date().getFullYear()} Berbinar Insightful Indonesia
        </div>

         <div className="absolute top-0 right-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
         <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-500 rounded-full blur-[120px] opacity-20"></div>
      </div>

      {/* Right Side - Form */}
      <div className="flex items-center justify-center p-6 bg-slate-50">
        <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-2 font-heading">Buat Akun Baru</h2>
            <p className="text-slate-500">Isi data diri untuk mendaftar</p>
          </div>

          <div className="flex bg-slate-50 p-1 rounded-xl mb-6">
            <button
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${role === 'CLIENT' ? 'bg-white shadow text-primary-600' : 'text-slate-500 hover:text-slate-700'}`}
              onClick={() => setRole('CLIENT')}
            >
              Saya Klien
            </button>
            <button
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${role === 'PSYCHOLOGIST' ? 'bg-white shadow text-primary-600' : 'text-slate-500 hover:text-slate-700'}`}
              onClick={() => setRole('PSYCHOLOGIST')}
            >
              Saya Psikolog
            </button>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-xl mb-6 text-sm flex items-center gap-2 border border-red-100">
              <WarningCircle size={20} weight="fill" />
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-50 text-green-600 p-3 rounded-xl mb-6 text-sm flex items-center gap-2 border border-green-100">
              <CheckCircle size={20} weight="fill" />
              {success} Mengalihkan...
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Nama Lengkap</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                type="text"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                placeholder="Nama kamu"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Email</label>
              <input
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                type="email"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                placeholder="nama@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Password</label>
              <input
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                type="password"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                placeholder="••••••••"
              />
            </div>

            {role === 'PSYCHOLOGIST' && (
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Nomor SIPP</label>
                <input
                  name="sippNumber"
                  value={formData.sippNumber}
                  onChange={handleInputChange}
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="Nomor lisensi praktik"
                />
              </div>
            )}

            <div className="flex items-start gap-2 pt-2">
               <input type="checkbox" required className="mt-1 w-4 h-4 text-primary-600 rounded focus:ring-primary-500 border-gray-300" />
               <p className="text-sm text-slate-600">
                 Saya menyetujui <a href="#" className="text-primary-600 font-bold hover:underline">Syarat & Ketentuan</a> dan <a href="#" className="text-primary-600 font-bold hover:underline">Kebijakan Privasi</a>.
               </p>
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full py-3.5 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-primary-500/20 hover:shadow-primary-500/30 hover:scale-[1.01] flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
               {isPending ? <CircleNotch className="animate-spin" size={24} /> : "Daftar Sekarang"}
            </button>
          </form>

          <p className="mt-8 text-center text-slate-600">
            Sudah punya akun? <Link href="/login" className="text-primary-600 font-bold hover:underline">Masuk</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
