import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Mail, Key, ArrowRight } from 'lucide-react';

/**
 * PecahUang.id - Login Page
 * Aesthetic: Industrial Utilitarian with Refined Accents
 * Stack: React (Vite), TypeScript, Tailwind CSS, Framer Motion
 */

// --- Animation Variants ---
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1,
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

const imageVariants = {
    hidden: { scale: 1.1, opacity: 0 },
    visible: {
        scale: 1,
        opacity: 1,
        transition: { duration: 1.2, ease: "easeOut" } as const,
    },
};

const LoginForm: React.FC = () => {
    return (
        <div className="min-h-screen bg-[#f8f9ff] flex flex-col lg:flex-row font-sans text-[#0b1c30]">
            {/* --- Left Side: Login Form --- */}
            <main className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12 lg:px-12 bg-[#f8f9ff]">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="w-full max-w-[440px]"
                >
                    {/* Header / Logo */}
                    <header className="mb-10">
                        <motion.div
                            variants={itemVariants}
                            className="text-2xl font-black tracking-tighter text-[#006948] mb-8"
                        >
                            PecahUang.id
                        </motion.div>

                        <motion.div
                            variants={itemVariants}
                            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#00855d] text-white mb-6 shadow-lg shadow-[#006948]/20"
                        >
                            <Lock size={28} />
                        </motion.div>

                        <motion.h1 variants={itemVariants} className="text-4xl font-bold tracking-tight mb-2">
                            Selamat Datang Kembali
                        </motion.h1>
                        <motion.p variants={itemVariants} className="text-[#3d4a42] font-medium">
                            Kelola penukaran mata uang Anda dengan mudah dan aman.
                        </motion.p>
                    </header>

                    {/* Login Card */}
                    <motion.div
                        variants={itemVariants}
                        className="bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#bccac0]/30"
                    >
                        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                            {/* Email Field */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-[#0b1c30]" htmlFor="email">
                                    Alamat Email
                                </label>
                                <div className="relative group">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6d7a72] group-focus-within:text-[#006948] transition-colors">
                                        <Mail size={20} />
                                    </div>
                                    <input
                                        id="email"
                                        type="email"
                                        className="w-full pl-12 pr-4 py-3 bg-[#f8f9ff] border border-[#bccac0] rounded-xl focus:ring-2 focus:ring-[#006948] focus:border-transparent outline-none transition-all placeholder:text-[#bccac0]"
                                        placeholder="name@company.com"
                                    />
                                </div>
                            </div>

                            {/* Password Field */}
                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <label className="text-xs font-bold uppercase tracking-wider text-[#0b1c30]" htmlFor="password">
                                        Kata Sandi
                                    </label>
                                    <a href="#" className="text-xs font-bold text-[#006948] hover:underline">Lupa Kata Sandi?</a>
                                </div>
                                <div className="relative group">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6d7a72] group-focus-within:text-[#006948] transition-colors">
                                        <Key size={20} />
                                    </div>
                                    <input
                                        id="password"
                                        type="password"
                                        className="w-full pl-12 pr-4 py-3 bg-[#f8f9ff] border border-[#bccac0] rounded-xl focus:ring-2 focus:ring-[#006948] focus:border-transparent outline-none transition-all placeholder:text-[#bccac0]"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="pt-2 space-y-4">
                                <motion.button
                                    whileHover={{ scale: 1.01 }}
                                    whileTap={{ scale: 0.99 }}
                                    className="w-full bg-[#006948] text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-[#006948]/20 hover:bg-[#005137] transition-all flex items-center justify-center gap-2"
                                >
                                    Masuk Ke Akun
                                    <ArrowRight size={20} />
                                </motion.button>

                                <div className="relative flex items-center py-2">
                                    <div className="flex-grow border-t border-[#bccac0]"></div>
                                    <span className="flex-shrink mx-4 text-[10px] font-black tracking-[0.2em] text-[#bccac0] uppercase">ATAU</span>
                                    <div className="flex-grow border-t border-[#bccac0]"></div>
                                </div>

                                <motion.button
                                    whileHover={{ backgroundColor: '#eff4ff' }}
                                    className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-[#bccac0] rounded-xl bg-white text-[#0b1c30] font-bold transition-colors"
                                >
                                    <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
                                    Masuk dengan Google
                                </motion.button>
                            </div>
                        </form>
                    </motion.div>

                    {/* Bottom Prompt */}
                    <motion.div variants={itemVariants} className="mt-8 text-center">
                        <p className="text-[#3d4a42] font-medium">
                            Belum memiliki akun? <a href="#" className="text-[#006948] font-bold hover:underline ml-1">Daftar Sekarang</a>
                        </p>
                    </motion.div>

                    {/* Footer Links */}
                    <motion.footer variants={itemVariants} className="mt-12 pt-8 border-t border-[#bccac0]/30 flex flex-wrap justify-center gap-6">
                        {['Privacy Policy', 'Terms of Service', 'Security'].map((link) => (
                            <a key={link} href="#" className="text-[10px] font-bold uppercase tracking-widest text-[#6d7a72] hover:text-[#006948] transition-colors">
                                {link}
                            </a>
                        ))}
                    </motion.footer>
                </motion.div>
            </main>

            {/* --- Right Side: Decorative --- */}
            <aside className="hidden lg:block lg:w-1/2 relative overflow-hidden bg-[#68dba9]">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={imageVariants}
                    className="absolute inset-0"
                >
                    <img
                        alt="Financial Background"
                        className="w-full h-full object-cover"
                        src="https://images.unsplash.com/photo-1621416894569-0f39ed31d247?q=80&w=1974&auto=format&fit=crop"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#006948]/90 via-[#006948]/30 to-transparent" />
                </motion.div>

                <div className="absolute top-8 right-8">
                    <div className="flex items-center gap-6 text-white font-bold text-sm tracking-wide">
                        <a href="#" className="hover:text-[#85f8c4] transition-colors">Rates</a>
                        <a href="#" className="hover:text-[#85f8c4] transition-colors">Locations</a>
                        <a href="#" className="hover:text-[#85f8c4] transition-colors">History</a>
                    </div>
                </div>

                <div className="absolute bottom-12 left-12 right-12 text-white">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                    >
                        <h2 className="text-5xl font-bold mb-6 leading-tight max-w-lg">
                            Solusi Cerdas Penukaran Valuta Asing.
                        </h2>
                        <p className="text-lg text-[#85f8c4] font-medium max-w-md mb-10 leading-relaxed">
                            Pantau kurs real-time, temukan lokasi terdekat, dan kelola histori transaksi Anda dalam satu platform yang aman.
                        </p>

                        <div className="flex gap-4">
                            {[
                                { pair: 'USD TO IDR', rate: '15,645.00' },
                                { pair: 'EUR TO IDR', rate: '16,920.00' }
                            ].map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    whileHover={{ y: -5 }}
                                    className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/20 min-w-[160px]"
                                >
                                    <div className="text-[10px] font-black tracking-widest uppercase text-[#85f8c4] mb-1">{item.pair}</div>
                                    <div className="text-2xl font-bold">{item.rate}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Industrial Texture Overlay */}
                <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
            </aside>
        </div>
    );
};

export default LoginForm;