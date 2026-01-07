
"use client";
import Link from 'next/link';
import { Brain, GoogleLogo, FacebookLogo, WarningCircle, CircleNotch } from '@/components/IconsClient';
import { useState } from 'react';
import { loginAction } from '@/app/actions/auth';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);


  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsPending(true);
    setError(null);

    try {
      const result = await loginAction({ email, password });
      if (result?.error) {
        setError(result.error);
        setIsPending(false);
      }
      // Redirect handled by Server Action if successful or throw redirect error
    } catch (error) {
      console.error(error);
      setIsPending(false);
    }
  }

  return (
    <main className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side - Image/Info */}
      <div className="hidden lg:flex flex-col justify-between bg-primary-900 text-white p-12 relative overflow-hidden">
        <div className="relative z-10">
          <Link href="/" className="text-2xl font-bold flex items-center gap-2 mb-12 font-heading">
            <Brain weight="fill" className="text-primary-400" size={32} />
            Berbinar
          </Link>
          <h1 className="text-5xl font-bold mb-6 font-heading">Selamat Datang Kembali!</h1>
          <p className="text-primary-200 text-xl max-w-md">Perjalanan menuju kesehatan mental yang lebih baik berlanjut di sini.</p>
        </div>
        <div className="relative z-10 text-sm text-primary-400">
           &copy; {new Date().getFullYear()} Berbinar Insightful Indonesia
        </div>

        {/* Background Pattern */}
        <div className="absolute top-0 right-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-primary-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-400 rounded-full blur-[100px] opacity-10"></div>
      </div>

      {/* Right Side - Form */}
      <div className="flex items-center justify-center p-6 bg-slate-50">
        <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-2 font-heading">Masuk ke Akunmu</h2>
            <p className="text-slate-500">Silakan masukkan detail akun untuk melanjutkan</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-xl mb-6 text-sm flex items-center gap-2 border border-red-100">
              <WarningCircle size={20} weight="fill" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Email</label>
              <input
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                placeholder="nama@email.com"
              />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="block text-sm font-bold text-slate-700">Password</label>
                <Link href="#" className="text-sm text-primary-600 font-semibold hover:underline">Lupa Password?</Link>
              </div>
              <input
                name="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full py-3.5 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-primary-500/20 hover:shadow-primary-500/30 hover:scale-[1.01] flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isPending ? <CircleNotch className="animate-spin" size={24} /> : "Masuk"}
            </button>
          </form>

          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div>
              <div className="relative flex justify-center text-sm"><span className="px-4 bg-white text-slate-500">atau masuk dengan</span></div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <button className="flex items-center justify-center gap-2 py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors font-semibold text-slate-600">
                <GoogleLogo size={20} weight="bold" className="text-red-500" /> Google
              </button>
              <button className="flex items-center justify-center gap-2 py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors font-semibold text-slate-600">
                <FacebookLogo size={20} weight="fill" className="text-blue-600" /> Facebook
              </button>
            </div>
          </div>

          <p className="mt-8 text-center text-slate-600">
            Belum punya akun? <Link href="/register" className="text-primary-600 font-bold hover:underline">Daftar Sekarang</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
