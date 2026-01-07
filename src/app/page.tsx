"use client";
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Star, ArrowRight, ShieldCheck, Certificate, CalendarCheck, LockKey, UsersThree, User } from '@/components/IconsClient';
import { FadeIn, ScaleIn, HoverCard, PageTransition } from '@/components/Animations';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <PageTransition>
        {/* Hero Section */}
        <section className="pt-[140px] pb-24 bg-[radial-gradient(ellipse_at_top_right,_var(--color-primary-50),_white)] overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <FadeIn>
                <div className="inline-flex items-center gap-2 bg-white/50 backdrop-blur-sm border border-primary-100 px-4 py-2 rounded-full text-primary-700 font-semibold mb-6 shadow-sm">
                  <Star weight="fill" className="text-warning-500" />
                  <span>Kesehatan Mental Prioritas Kami</span>
                </div>
                <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight font-heading">
                  Temukan Ketenangan <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-400">Batinmu</span> Bersama Kami
                </h1>
                <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg">
                  Platform konsultasi psikologi terintegrasi yang mempertemukanmu dengan psikolog profesional. Aman, nyaman, dan fleksibel.
                </p>
                <div className="flex flex-wrap gap-4">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Link href="/psychologists" className="inline-flex items-center justify-center px-8 py-4 font-bold text-white bg-gradient-to-br from-primary-600 to-primary-500 rounded-full shadow-lg shadow-primary-500/30 text-lg group">
                      Cari Psikolog <ArrowRight weight="bold" className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Link href="#cara-kerja" className="inline-flex items-center justify-center px-8 py-4 font-bold text-primary-700 bg-white border-2 border-primary-100 rounded-full text-lg">
                      Pelajari Cara Kerja
                    </Link>
                  </motion.div>
                </div>

                <div className="flex items-center gap-6 mt-12">
                  <div className="flex -space-x-4">
                    {[1, 2, 3].map((i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + (i * 0.1) }}
                        className="w-12 h-12 rounded-full border-4 border-white bg-slate-200 flex items-center justify-center text-slate-400"
                      >
                        <User weight="fill" size={24} />
                      </motion.div>
                    ))}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-lg leading-none">1000+</p>
                    <p className="text-sm text-slate-500">Klien Terbantu</p>
                  </div>
                </div>
              </FadeIn>

              <div className="relative">
                <ScaleIn delay={0.2}>
                  <div className="aspect-[4/3] bg-gradient-to-br from-primary-100 to-secondary-50 rounded-3xl flex items-center justify-center relative overflow-hidden shadow-2xl">
                     <UsersThree className="text-primary-300 opacity-50 text-9xl absolute" weight="duotone" />

                     {/* Floating Cards */}
                     <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute bottom-12 left-[-20px] bg-white p-4 rounded-xl shadow-xl w-[200px] border border-slate-100"
                      >
                        <div className="flex items-center gap-3 mb-2">
                           <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                           <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Status</span>
                        </div>
                        <p className="font-bold text-slate-800">Konsultasi Selesai</p>
                        <p className="text-xs text-slate-500 mt-1">&quot;Sangat melegakan!&quot;</p>
                     </motion.div>

                     <motion.div
                        animate={{ y: [0, -15, 0] }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="absolute top-12 right-[-20px] bg-white p-4 rounded-xl shadow-xl w-[180px] border border-slate-100"
                      >
                        <div className="flex items-center gap-3">
                           <div className="bg-primary-50 p-2 rounded-lg text-primary-600">
                              <ShieldCheck weight="fill" size={24} />
                           </div>
                           <div>
                              <p className="font-bold text-sm text-slate-900">Privasi Aman</p>
                              <p className="text-xs text-slate-500">100% Rahasia</p>
                           </div>
                        </div>
                     </motion.div>
                  </div>
                </ScaleIn>
              </div>
            </div>
          </div>
        </section>

        {/* Excellence Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <FadeIn>
              <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 font-heading">Kenapa Memilih Berbinar?</h2>
                <p className="text-lg text-slate-600">Kami berkomitmen memberikan layanan kesehatan mental terbaik dengan standar profesional dan kenyamanan maksimal.</p>
              </div>
            </FadeIn>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Certificate,
                  title: 'Psikolog Terverifikasi',
                  desc: 'Seluruh psikolog kami memiliki SIPP & STR aktif serta terverifikasi secara ketat.'
                },
                {
                  icon: CalendarCheck,
                  title: 'Jadwal Fleksibel',
                  desc: 'Pilih waktu konsultasi yang sesuai dengan kesibukanmu, online maupun offline.'
                },
                {
                  icon: LockKey,
                  title: 'Data Terjamin Aman',
                  desc: 'Kami menerapkan enkripsi data sesuai standar keamanan untuk melindungi privasimu.'
                }
              ].map((feature, idx) => (
                <FadeIn key={idx} delay={idx * 0.1} className="h-full">
                  <HoverCard className="h-full bg-slate-50 rounded-2xl p-8 border border-slate-100 group">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-primary-50 transition-colors">
                      <feature.icon weight="fill" className="text-primary-600 text-3xl" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3 font-heading">{feature.title}</h3>
                    <p className="text-slate-600 leading-relaxed">
                      {feature.desc}
                    </p>
                  </HoverCard>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      </PageTransition>

      <Footer />
    </main>
  );
}
