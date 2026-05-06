"use client";

import React from 'react';
import { motion } from 'framer-motion';
import {
    TrendingUp,
    Mail,
    Lock,
    User,
    ArrowRight,
    ShieldCheck,
    Globe,

} from 'lucide-react';

/**
 * PecahUang.id - Registration Page
 * Aesthetic: Industrial Utilitarian with Refined Accents.
 * Built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.
 * Consistent with Dashboard design.
 */

// --- Animation Variants ---
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } as const }
};

export default function Register() {
    return (
        <div className="min-h-screen bg-[#f8f9ff] text-[#0b1c30] font-sans selection:bg-emerald-100 selection:text-emerald-900 overflow-x-hidden flex flex-col">
            {/* Background Texture Overlay */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

            {/* Navigation */}
            <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md px-6 md:px-12 py-4 flex justify-between items-center">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-2 text-xl font-extrabold tracking-tighter"
                >
                    <div className="w-8 h-8 bg-[#006948] rounded flex items-center justify-center text-white">
                        <TrendingUp size={18} strokeWidth={3} />
                    </div>
                    <span className="font-display">PecahUang.id</span>
                </motion.div>

                <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-500 uppercase tracking-widest text-[11px]">
                    <a href="#" className="hover:text-emerald-700 transition-colors">Rates</a>
                    <a href="#" className="hover:text-emerald-700 transition-colors">Locations</a>
                    <a href="#" className="hover:text-emerald-700 transition-colors">History</a>
                </div>

                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-[#006948] text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-lg shadow-emerald-700/10 hover:bg-emerald-800 transition-all"
                >
                    Book Now
                </motion.button>
            </nav>

            {/* Main Content */}
            <main className="relative z-10 flex-grow flex items-center justify-center px-6 py-16 md:py-24">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="w-full max-w-[520px]"
                >
                    {/* Card Header */}
                    <motion.div variants={itemVariants} className="text-center mb-10">
                        <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4 font-display">Daftar Akun</h1>
                        <p className="text-slate-500 font-medium">Mulai perjalanan finansial Anda hari ini bersama platform penukaran uang terpercaya.</p>
                    </motion.div>

                    {/* Form Card */}
                    <motion.div
                        variants={itemVariants}
                        className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-200 shadow-2xl shadow-slate-200/40 relative overflow-hidden"
                    >
                        {/* Industrial Accent Line */}
                        <div className="absolute top-0 left-0 w-full h-1.5 bg-[#006948]" />

                        <form className="space-y-6">
                            {/* Full Name */}
                            <div className="space-y-2">
                                <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                    <User size={14} className="text-emerald-600" />
                                    Nama Lengkap
                                </label>
                                <input
                                    type="text"
                                    placeholder="Masukkan nama lengkap"
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 outline-none transition-all font-medium placeholder:text-slate-300"
                                />
                            </div>

                            {/* Email */}
                            <div className="space-y-2">
                                <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                    <Mail size={14} className="text-emerald-600" />
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    placeholder="nama@email.com"
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 outline-none transition-all font-medium placeholder:text-slate-300"
                                />
                            </div>

                            {/* Password Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                        <Lock size={14} className="text-emerald-600" />
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        placeholder="••••••••"
                                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 outline-none transition-all font-medium placeholder:text-slate-300"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                        <ShieldCheck size={14} className="text-emerald-600" />
                                        Konfirmasi
                                    </label>
                                    <input
                                        type="password"
                                        placeholder="••••••••"
                                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 outline-none transition-all font-medium placeholder:text-slate-300"
                                    />
                                </div>
                            </div>

                            {/* Terms */}
                            <div className="flex items-start gap-3 py-2">
                                <div className="relative flex items-center">
                                    <input
                                        type="checkbox"
                                        id="terms"
                                        className="w-5 h-5 rounded-lg border-slate-300 text-[#006948] focus:ring-emerald-500 transition-all cursor-pointer"
                                    />
                                </div>
                                <label htmlFor="terms" className="text-sm text-slate-500 leading-snug cursor-pointer">
                                    Saya menyetujui <span className="text-[#006948] font-bold hover:underline">Ketentuan Layanan</span> dan <span className="text-[#006948] font-bold hover:underline">Kebijakan Privasi</span>.
                                </label>
                            </div>

                            {/* Actions */}
                            <div className="pt-4 space-y-4">
                                <motion.button
                                    whileHover={{ scale: 1.01 }}
                                    whileTap={{ scale: 0.99 }}
                                    type="submit"
                                    className="w-full bg-[#006948] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-emerald-900/10 hover:bg-emerald-800 transition-all group"
                                >
                                    Create Account
                                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </motion.button>

                                <div className="relative flex items-center py-4">
                                    <div className="flex-grow border-t border-slate-100"></div>
                                    <span className="flex-shrink mx-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-300">Atau Daftar Dengan</span>
                                    <div className="flex-grow border-t border-slate-100"></div>
                                </div>

                                <button
                                    type="button"
                                    className="w-full flex items-center justify-center gap-3 px-6 py-4 border border-slate-200 rounded-2xl bg-white text-slate-600 font-bold hover:bg-slate-50 transition-all active:scale-[0.98]"
                                >
                                    <Globe size={20} className="text-blue-500" />
                                    Sign Up with Google
                                </button>
                            </div>
                        </form>
                    </motion.div>

                    <motion.div variants={itemVariants} className="mt-8 text-center">
                        <p className="text-slate-500 font-medium">
                            Sudah memiliki akun? <a href="#" className="text-[#006948] font-bold hover:underline ml-1">Masuk Sekarang</a>
                        </p>
                    </motion.div>
                </motion.div>
            </main>

            {/* Footer */}
            <footer className="bg-white border-t border-slate-200 py-12 relative z-10">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex flex-col items-center md:items-start gap-2">
                        <div className="font-display text-2xl font-black text-primary">PecahUang.id</div>
                        <p className="text-slate-400 text-sm font-medium">© 2024 PecahUang.id. Memberikan layanan finansial transparan.</p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
                        {['Privacy Policy', 'Terms of Service', 'Security', 'Contact'].map((link) => (
                            <a key={link} href="#" className="text-[11px] font-bold uppercase tracking-widest text-slate-400 hover:text-emerald-700 transition-colors">
                                {link}
                            </a>
                        ))}
                    </div>
                </div>
            </footer>

            {/* Decorative Bottom Line */}
            <div className="fixed bottom-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-600 z-50" />
        </div>
    );
}