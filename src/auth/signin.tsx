import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Mail, Key, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { authApi } from '../services/api';
import { useAuth } from '../context/AuthContext';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } as const },
};
const imageVariants = {
    hidden: { scale: 1.1, opacity: 0 },
    visible: { scale: 1, opacity: 1, transition: { duration: 1.2, ease: 'easeOut' } as const },
};

const LoginForm: React.FC = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);
        try {
            const res = await authApi.login({ email, password });
            await login(res.data.token);
            // role is now in AuthContext after fetchUser resolves
            const role = res.data.role as string;
            navigate(role === 'admin' ? '/dashboard' : '/penukaran');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Login gagal. Periksa email dan password Anda.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setIsGoogleLoading(true);
        try {
            const res = await authApi.getGoogleAuthUrl();
            window.location.href = res.data.url;
        } catch {
            setError('Gagal memulai login dengan Google.');
            setIsGoogleLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f8f9ff] flex flex-col lg:flex-row font-sans text-[#0b1c30]">
            <main className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12 lg:px-12">
                <motion.div variants={containerVariants} initial="hidden" animate="visible" className="w-full max-w-[440px]">
                    <header className="mb-10">
                        <motion.div variants={itemVariants} className="text-2xl font-black tracking-tighter text-[#006948] mb-8">PecahUang.id</motion.div>
                        <motion.div variants={itemVariants} className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#00855d] text-white mb-6 shadow-lg shadow-[#006948]/20">
                            <Lock size={28} />
                        </motion.div>
                        <motion.h1 variants={itemVariants} className="text-4xl font-bold tracking-tight mb-2">Selamat Datang Kembali</motion.h1>
                        <motion.p variants={itemVariants} className="text-[#3d4a42] font-medium">Kelola penukaran mata uang Anda dengan mudah dan aman.</motion.p>
                    </header>

                    <motion.div variants={itemVariants} className="bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#bccac0]/30">
                        {error && (
                            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-5 flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
                                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                                <span>{error}</span>
                            </motion.div>
                        )}
                        <form className="space-y-5" onSubmit={handleSubmit}>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-[#0b1c30]" htmlFor="email">Alamat Email</label>
                                <div className="relative group">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6d7a72] group-focus-within:text-[#006948] transition-colors"><Mail size={20} /></div>
                                    <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required
                                        className="w-full pl-12 pr-4 py-3 bg-[#f8f9ff] border border-[#bccac0] rounded-xl focus:ring-2 focus:ring-[#006948] focus:border-transparent outline-none transition-all placeholder:text-[#bccac0]"
                                        placeholder="name@company.com" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <label className="text-xs font-bold uppercase tracking-wider text-[#0b1c30]" htmlFor="password">Kata Sandi</label>
                                    <a href="#" className="text-xs font-bold text-[#006948] hover:underline">Lupa Kata Sandi?</a>
                                </div>
                                <div className="relative group">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6d7a72] group-focus-within:text-[#006948] transition-colors"><Key size={20} /></div>
                                    <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required
                                        className="w-full pl-12 pr-4 py-3 bg-[#f8f9ff] border border-[#bccac0] rounded-xl focus:ring-2 focus:ring-[#006948] focus:border-transparent outline-none transition-all placeholder:text-[#bccac0]"
                                        placeholder="••••••••" />
                                </div>
                            </div>

                            <div className="pt-2 space-y-4">
                                <motion.button type="submit" disabled={isLoading} whileHover={{ scale: isLoading ? 1 : 1.01 }} whileTap={{ scale: isLoading ? 1 : 0.99 }}
                                    className="w-full bg-[#006948] text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-[#006948]/20 hover:bg-[#005137] transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed">
                                    {isLoading ? <><Loader2 size={20} className="animate-spin" /> Memproses...</> : <>Masuk Ke Akun <ArrowRight size={20} /></>}
                                </motion.button>

                                <div className="relative flex items-center py-2">
                                    <div className="flex-grow border-t border-[#bccac0]" />
                                    <span className="flex-shrink mx-4 text-[10px] font-black tracking-[0.2em] text-[#bccac0] uppercase">ATAU</span>
                                    <div className="flex-grow border-t border-[#bccac0]" />
                                </div>

                                <motion.button type="button" onClick={handleGoogleLogin} disabled={isGoogleLoading} whileHover={{ backgroundColor: '#eff4ff' }}
                                    className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-[#bccac0] rounded-xl bg-white text-[#0b1c30] font-bold transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
                                    {isGoogleLoading
                                        ? <Loader2 size={20} className="animate-spin" />
                                        : <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />}
                                    Masuk dengan Google
                                </motion.button>
                            </div>
                        </form>
                    </motion.div>

                    <motion.div variants={itemVariants} className="mt-8 text-center">
                        <p className="text-[#3d4a42] font-medium">
                            Belum memiliki akun?{' '}
                            <Link to="/signup" className="text-[#006948] font-bold hover:underline ml-1">Daftar Sekarang</Link>
                        </p>
                    </motion.div>

                    <motion.footer variants={itemVariants} className="mt-12 pt-8 border-t border-[#bccac0]/30 flex flex-wrap justify-center gap-6">
                        {['Privacy Policy', 'Terms of Service', 'Security'].map(link => (
                            <a key={link} href="#" className="text-[10px] font-bold uppercase tracking-widest text-[#6d7a72] hover:text-[#006948] transition-colors">{link}</a>
                        ))}
                    </motion.footer>
                </motion.div>
            </main>

            <aside className="hidden lg:block lg:w-1/2 relative overflow-hidden bg-[#68dba9]">
                <motion.div initial="hidden" animate="visible" variants={imageVariants} className="absolute inset-0">
                    <img alt="Financial Background" className="w-full h-full object-cover"
                        src="https://images.unsplash.com/photo-1621416894569-0f39ed31d247?q=80&w=1974&auto=format&fit=crop" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#006948]/90 via-[#006948]/30 to-transparent" />
                </motion.div>
                <div className="absolute bottom-12 left-12 right-12 text-white">
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
                        <h2 className="text-5xl font-bold mb-6 leading-tight max-w-lg">Solusi Cerdas Penukaran Valuta Asing.</h2>
                        <div className="flex gap-4 mt-10">
                            {[{ pair: 'USD TO IDR', rate: '15,645.00' }, { pair: 'EUR TO IDR', rate: '16,920.00' }].map((item, idx) => (
                                <motion.div key={idx} whileHover={{ y: -5 }} className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/20 min-w-[160px]">
                                    <div className="text-[10px] font-black tracking-widest uppercase text-[#85f8c4] mb-1">{item.pair}</div>
                                    <div className="text-2xl font-bold">{item.rate}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </aside>
        </div>
    );
};

export default LoginForm;