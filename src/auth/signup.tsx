import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Loader2, AlertCircle } from 'lucide-react';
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

export default function RegistrationForm() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [agreed, setAgreed] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        if (password !== confirm) { setError('Password dan konfirmasi tidak cocok.'); return; }
        if (!agreed) { setError('Anda harus menyetujui Ketentuan Layanan.'); return; }
        setIsLoading(true);
        try {
            await authApi.register({ fullName, email, password });
            const loginRes = await authApi.login({ email, password });
            await login(loginRes.data.token);
            navigate('/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Pendaftaran gagal. Coba lagi.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleSignup = async () => {
        setIsGoogleLoading(true);
        try {
            const res = await authApi.getGoogleAuthUrl();
            window.location.href = res.data.url;
        } catch {
            setError('Gagal memulai pendaftaran dengan Google.');
            setIsGoogleLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f8f9ff] flex flex-col md:flex-row font-sans text-[#0b1c30]">
            {/* Left branding */}
            <section className="hidden md:flex md:w-1/2 relative overflow-hidden bg-[#68dba9]">
                <motion.div initial={{ scale: 1.1, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.2 }} className="absolute inset-0">
                    <img alt="Financial Abstract Background" className="w-full h-full object-cover mix-blend-overlay opacity-40"
                        src="https://images.unsplash.com/photo-1639754390580-2e7437267698?q=80&w=2041&auto=format&fit=crop" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#006948]/90 via-[#006948]/20 to-transparent" />
                </motion.div>
                <div className="relative z-10 flex flex-col justify-between p-16 w-full">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="text-2xl font-black tracking-tighter text-white">
                        PecahUang.id
                    </motion.div>
                    <div className="max-w-md">
                        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                            className="text-5xl font-bold text-white mb-6 leading-[1.1] tracking-tight">
                            Solusi Finansial Modern untuk Anda.
                        </motion.h2>
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                            className="text-lg text-white font-medium leading-relaxed">
                            Platform pertukaran mata uang dengan nilai tukar terbaik dan transaksi transparan.
                        </motion.p>
                    </div>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="flex items-center gap-4">
                        <div className="flex -space-x-3">
                            {[1, 2, 3].map(i => (
                                <img key={i} alt={`User ${i}`} className="w-10 h-10 rounded-full border-2 border-white object-cover"
                                    src={`https://i.pravatar.cc/150?u=${i + 10}`} />
                            ))}
                        </div>
                        <div className="text-white text-sm">Bergabunglah dengan <span className="font-bold text-[#85f8c4]">10,000+</span> pengguna lainnya.</div>
                    </motion.div>
                </div>
            </section>

            {/* Right form */}
            <section className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 bg-[#f8f9ff]">
                <motion.div variants={containerVariants} initial="hidden" animate="visible" className="w-full max-w-[440px]">
                    <div className="md:hidden mb-8">
                        <div className="text-2xl font-black tracking-tighter text-[#006948]">PecahUang.id</div>
                    </div>

                    <header className="mb-8">
                        <motion.h1 variants={itemVariants} className="text-4xl font-bold tracking-tight mb-2">Daftar Akun</motion.h1>
                        <motion.p variants={itemVariants} className="text-[#3d4a42] font-medium">Mulai perjalanan finansial Anda hari ini.</motion.p>
                    </header>

                    {error && (
                        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-5 flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
                            <AlertCircle size={16} className="mt-0.5 shrink-0" />
                            <span>{error}</span>
                        </motion.div>
                    )}

                    <form className="space-y-5" onSubmit={handleSubmit}>
                        <motion.div variants={itemVariants}>
                            <label className="block text-xs font-bold uppercase tracking-wider text-[#0b1c30] mb-2">Nama Lengkap</label>
                            <input type="text" value={fullName} onChange={e => setFullName(e.target.value)} required
                                className="w-full px-4 py-3 bg-white border border-[#bccac0] rounded-xl focus:ring-2 focus:ring-[#006948] focus:border-transparent outline-none transition-all placeholder:text-[#bccac0]"
                                placeholder="Masukkan nama lengkap" />
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <label className="block text-xs font-bold uppercase tracking-wider text-[#0b1c30] mb-2">Email Address</label>
                            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                                className="w-full px-4 py-3 bg-white border border-[#bccac0] rounded-xl focus:ring-2 focus:ring-[#006948] focus:border-transparent outline-none transition-all placeholder:text-[#bccac0]"
                                placeholder="nama@email.com" />
                        </motion.div>

                        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-[#0b1c30] mb-2">Password</label>
                                <input type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={6}
                                    className="w-full px-4 py-3 bg-white border border-[#bccac0] rounded-xl focus:ring-2 focus:ring-[#006948] focus:border-transparent outline-none transition-all placeholder:text-[#bccac0]"
                                    placeholder="••••••••" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-[#0b1c30] mb-2">Konfirmasi</label>
                                <input type="password" value={confirm} onChange={e => setConfirm(e.target.value)} required
                                    className="w-full px-4 py-3 bg-white border border-[#bccac0] rounded-xl focus:ring-2 focus:ring-[#006948] focus:border-transparent outline-none transition-all placeholder:text-[#bccac0]"
                                    placeholder="••••••••" />
                            </div>
                        </motion.div>

                        <motion.div variants={itemVariants} className="flex items-start gap-3 py-2">
                            <input id="terms" type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)}
                                className="mt-1 w-4 h-4 rounded border-[#bccac0] text-[#006948] focus:ring-[#006948]" />
                            <label htmlFor="terms" className="text-sm text-[#3d4a42] leading-tight">
                                Saya menyetujui <a href="#" className="text-[#006948] font-bold hover:underline">Ketentuan Layanan</a> dan <a href="#" className="text-[#006948] font-bold hover:underline">Kebijakan Privasi</a>.
                            </label>
                        </motion.div>

                        <motion.div variants={itemVariants} className="pt-2 space-y-4">
                            <motion.button type="submit" disabled={isLoading} whileHover={{ scale: isLoading ? 1 : 1.01 }} whileTap={{ scale: isLoading ? 1 : 0.99 }}
                                className="w-full bg-[#006948] text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-[#006948]/20 hover:bg-[#005137] transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed">
                                {isLoading ? <><Loader2 size={20} className="animate-spin" /> Mendaftar...</> : <>Buat Akun <ArrowRight size={18} /></>}
                            </motion.button>

                            <div className="relative flex items-center py-2">
                                <div className="flex-grow border-t border-[#bccac0]" />
                                <span className="flex-shrink mx-4 text-[10px] font-black tracking-[0.2em] text-[#bccac0] uppercase">ATAU</span>
                                <div className="flex-grow border-t border-[#bccac0]" />
                            </div>

                            <motion.button type="button" onClick={handleGoogleSignup} disabled={isGoogleLoading} whileHover={{ backgroundColor: '#eff4ff' }}
                                className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-[#bccac0] rounded-xl bg-white text-[#0b1c30] font-bold transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
                                {isGoogleLoading
                                    ? <Loader2 size={20} className="animate-spin" />
                                    : <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />}
                                Daftar dengan Google
                            </motion.button>
                        </motion.div>
                    </form>

                    <motion.footer variants={itemVariants} className="mt-10 text-center">
                        <p className="text-[#3d4a42] font-medium">
                            Sudah memiliki akun?{' '}
                            <Link to="/signin" className="text-[#006948] font-bold hover:underline ml-1">Masuk</Link>
                        </p>
                    </motion.footer>
                </motion.div>
            </section>
        </div>
    );
}