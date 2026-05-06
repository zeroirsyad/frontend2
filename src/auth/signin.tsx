"use client";


import { motion } from 'framer-motion';
import {
    Lock,
    Mail,
    Key,
    ArrowRight,
    ShieldCheck,
    ArrowUpRight
} from 'lucide-react';

/**
 * PecahUang.id - Sign In Page
 * Aesthetic: Industrial Utilitarian with Refined Accents.
 * Built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.
 */

// --- Animation Variants ---
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2,
        },
    },
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } as const,
    },
};

const backgroundVariants = {
    animate: {
        opacity: [0.03, 0.05, 0.03],
        transition: { duration: 8, repeat: Infinity, ease: "easeInOut" } as const,
    }
};

export default function SignInPage() {
    return (
        <div className="min-h-screen bg-[#f8f9ff] text-[#0b1c30] font-sans selection:bg-emerald-100 selection:text-emerald-900 overflow-hidden relative">

            {/* --- Aesthetic Background Elements --- */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                {/* Subtle Industrial Grid */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{ backgroundImage: `radial-gradient(#006948 0.5px, transparent 0.5px)`, backgroundSize: '24px 24px' }}
                />
                {/* Refined Gradient Accents */}
                <motion.div
                    variants={backgroundVariants}
                    animate="animate"
                    className="absolute -top-[10%] -left-[5%] w-[40%] h-[40%] bg-emerald-200 rounded-full blur-[120px]"
                />
                <motion.div
                    variants={backgroundVariants}
                    animate="animate"
                    className="absolute -bottom-[10%] -right-[5%] w-[30%] h-[30%] bg-blue-100 rounded-full blur-[100px]"
                />
            </div>

            {/* --- Navigation / Header --- */}
            <header className="relative z-10 border-b border-slate-200/60 bg-white/50 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2"
                    >
                        <div className="w-8 h-8 bg-emerald-700 rounded-lg flex items-center justify-center text-white">
                            <span className="font-black text-xs italic">PU</span>
                        </div>
                        <span className="text-xl font-extrabold tracking-tighter text-emerald-800">PecahUang.id</span>
                    </motion.div>

                    <nav className="hidden md:flex items-center gap-8">
                        {['Rates', 'Locations', 'History'].map((item) => (
                            <a
                                key={item}
                                href="#"
                                className="text-sm font-semibold text-slate-500 hover:text-emerald-700 transition-colors"
                            >
                                {item}
                            </a>
                        ))}
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="bg-emerald-700 text-white px-6 py-2 rounded-full text-xs font-bold shadow-lg shadow-emerald-700/10 hover:bg-emerald-800 transition-all"
                        >
                            Book Now
                        </motion.button>
                    </nav>
                </div>
            </header>

            {/* --- Main Content --- */}
            <main className="relative z-10 flex flex-col lg:flex-row items-center justify-center min-h-[calc(100vh-80px)] px-6 py-12">

                {/* Left Column: Form Section */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="w-full max-w-[440px] lg:mr-auto lg:ml-[10%]"
                >
                    {/* Visual Anchor / Icon */}
                    <motion.div variants={itemVariants} className="mb-10">
                        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-100 mb-6 group">
                            <Lock className="w-6 h-6 text-emerald-700 group-hover:scale-110 transition-transform duration-300" />
                        </div>
                        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
                            Selamat Datang Kembali
                        </h1>
                        <p className="text-slate-500 leading-relaxed font-medium">
                            Kelola penukaran mata uang Anda dengan mudah dan aman di platform finansial terpercaya.
                        </p>
                    </motion.div>

                    {/* Login Card */}
                    <motion.div
                        variants={itemVariants}
                        className="bg-white rounded-3xl p-8 md:p-10 border border-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.04)] relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-5">
                            <ShieldCheck className="w-24 h-24 text-emerald-900" />
                        </div>

                        <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
                            {/* Email Field */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 ml-1" htmlFor="email">
                                    Alamat Email
                                </label>
                                <div className="relative group">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                                    <input
                                        id="email"
                                        type="email"
                                        placeholder="name@company.com"
                                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-medium text-slate-900"
                                    />
                                </div>
                            </div>

                            {/* Password Field */}
                            <div className="space-y-2">
                                <div className="flex justify-between items-center ml-1">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400" htmlFor="password">
                                        Kata Sandi
                                    </label>
                                    <a href="#" className="text-xs font-bold text-emerald-700 hover:text-emerald-800 transition-colors">
                                        Lupa Kata Sandi?
                                    </a>
                                </div>
                                <div className="relative group">
                                    <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                                    <input
                                        id="password"
                                        type="password"
                                        placeholder="••••••••"
                                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-medium text-slate-900"
                                    />
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="pt-2">
                                <motion.button
                                    whileHover={{ y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full bg-emerald-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-emerald-700/20 flex items-center justify-center gap-2 group hover:bg-emerald-800 transition-all"
                                >
                                    Masuk Ke Akun
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </motion.button>
                            </div>

                            {/* Divider */}
                            <div className="flex items-center gap-4 py-2">
                                <div className="h-px flex-grow bg-slate-100"></div>
                                <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">ATAU</span>
                                <div className="h-px flex-grow bg-slate-100"></div>
                            </div>

                            {/* Social Login */}
                            <motion.button
                                whileHover={{ backgroundColor: '#f8fafc' }}
                                className="w-full border border-slate-200 text-slate-600 font-bold py-4 rounded-2xl flex items-center justify-center gap-3 transition-all"
                            >
                                <Lock className="w-5 h-5 text-slate-400" />
                                Masuk dengan Google
                            </motion.button>
                        </form>
                    </motion.div>

                    {/* Bottom Prompt */}
                    <motion.div variants={itemVariants} className="mt-8 text-center lg:text-left">
                        <p className="text-sm font-medium text-slate-500">
                            Belum memiliki akun?{' '}
                            <a href="#" className="text-emerald-700 font-bold hover:underline decoration-2 underline-offset-4">
                                Daftar Gratis
                            </a>
                        </p>
                    </motion.div>
                </motion.div>

                {/* Right Column: Decorative Section (Desktop Only) */}
                <div className="hidden lg:flex w-1/2 h-full absolute right-0 top-0 items-center justify-center pointer-events-none">
                    <div className="relative w-full h-full max-w-2xl">
                        {/* Geometric Industrial Shapes */}
                        <motion.div
                            initial={{ opacity: 0, rotate: -10 }}
                            animate={{ opacity: 0.4, rotate: 0 }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className="absolute top-1/4 right-10 w-64 h-64 border-2 border-emerald-200 rounded-3xl"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5, duration: 1 }}
                            className="absolute top-1/2 right-20 -translate-y-1/2 w-[500px] h-[600px] bg-slate-100 rounded-[4rem] overflow-hidden shadow-2xl rotate-3"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1611974717483-9b25022ecf2d?auto=format&fit=crop&q=80&w=2071"
                                alt="Global Currency"
                                className="w-full h-full object-cover grayscale mix-blend-multiply opacity-20"
                            />
                            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-900/40 to-transparent" />

                            {/* Overlay Stat Card */}
                            <motion.div
                                initial={{ x: 50, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 1, duration: 0.8 }}
                                className="absolute bottom-12 -left-16 bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 max-w-xs -rotate-3"
                            >
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-white">
                                        <ArrowUpRight className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <div className="text-[10px] font-black text-slate-300 uppercase">Real-time Rates</div>
                                        <div className="font-bold text-slate-900">IDR ke USD Naik 0.4%</div>
                                    </div>
                                </div>
                                <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: '70%' }}
                                        transition={{ delay: 1.5, duration: 1 }}
                                        className="h-full bg-emerald-500"
                                    />
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </main>

            {/* --- Footer --- */}
            <footer className="relative z-10 border-t border-slate-200/60 bg-slate-50/50 py-10">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-center md:text-left">
                        <div className="text-lg font-extrabold tracking-tighter text-slate-900">PecahUang.id</div>
                        <p className="text-xs font-medium text-slate-400 mt-1">© 2026 Platform Penukaran Uang Modern By Irsyad. Keamanan Terjamin.</p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
                        {['Privacy Policy', 'Terms of Service', 'Security', 'Contact'].map((link) => (
                            <a key={link} href="#" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-emerald-700 transition-colors">
                                {link}
                            </a>
                        ))}
                    </div>
                </div>
            </footer>
        </div>
    );
}