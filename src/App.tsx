import { useEffect } from 'react';
import { motion } from 'framer-motion';

// --- Icons (Using Inline SVG to maintain zero-dependency reliability in Vite) ---
const TrendingUpIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);

const TimerIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const ShieldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

export default function PecahUang() {
  // Inject Google Fonts directly into the component's scope
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&family=Inter:wght@400;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  // Framer Motion Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } as const }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  return (
    <div className="bg-[#f8f9ff] text-[#0b1c30] font-['Inter'] antialiased selection:bg-[#00855d] selection:text-[#f5fff7] min-h-screen">

      {/* NAVIGATION */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 shadow-[0_4px_12px_rgba(15,23,42,0.05)] font-['Manrope'] antialiased">
        <div className="flex items-center justify-between px-8 h-20 max-w-7xl mx-auto">
          <div className="text-xl font-extrabold tracking-tight text-[#00855d] dark:text-[#68dba9]">
            PecahUang.id
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a className="text-[#5c647a] dark:text-slate-400 font-medium hover:text-[#006948] dark:hover:text-[#68dba9] transition-all duration-200 ease-in-out hover:opacity-80" href="#">Rates</a>
            <a className="text-[#5c647a] dark:text-slate-400 font-medium hover:text-[#006948] dark:hover:text-[#68dba9] transition-all duration-200 ease-in-out hover:opacity-80" href="#">Locations</a>
            <a className="text-[#5c647a] dark:text-slate-400 font-medium hover:text-[#006948] dark:hover:text-[#68dba9] transition-all duration-200 ease-in-out hover:opacity-80" href="#">History</a>
            <a className="text-[#5c647a] dark:text-slate-400 font-medium hover:text-[#006948] dark:hover:text-[#68dba9] transition-all duration-200 ease-in-out hover:opacity-80" href="#">About Us</a>
          </div>
          <button className="bg-[#006948] hover:bg-[#005137] dark:bg-[#00855d] dark:hover:bg-[#006c4a] text-white px-6 py-2.5 rounded-lg font-semibold active:scale-[0.98] transition-all duration-200 shadow-sm">
            Book Now
          </button>
        </div>
      </nav>

      <main className="pt-[100px]">
        {/* HERO SECTION */}
        <section className="px-6 md:px-8 py-16 md:py-20 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="flex-1 flex flex-col gap-6"
          >
            <h1 className="font-['Manrope'] text-4xl md:text-5xl lg:text-[40px] lg:leading-[48px] tracking-[-0.02em] font-bold text-[#0b1c30]">
              Tukar Uang Tanpa Antre, Pesan Sekarang di PecahUang.id
            </h1>
            <p className="font-['Inter'] text-lg text-[#5c647a] max-w-[540px] leading-relaxed">
              Platform penukaran valuta asing digital yang dirancang untuk presisi, keamanan, dan kemudahan. Dapatkan nilai tukar terbaik dan amankan mata uang Anda dalam hitungan menit.
            </p>
            <div className="pt-4">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="bg-[#006948] hover:bg-[#005137] text-white font-semibold text-xs tracking-widest px-8 py-4 rounded-lg shadow-[0_4px_12px_rgba(15,23,42,0.05)] hover:shadow-[0_12px_24px_rgba(15,23,42,0.08)] transition-all duration-200 ease-in-out uppercase"
              >
                Pesan Sekarang
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 w-full relative"
          >
            <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-[0_12px_24px_rgba(15,23,42,0.08)] border border-[#bccac0]/20 bg-white">
              <img
                alt="Financial dashboard illustration"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdJw6j2Kl4VJuo5qKZr_qxmnFR_vHiz6zLJWcJ3HiKsSSDB1WCu7GdtStWJOjGICxWbrBFNhAUqHzC2XWpIEg_W5vXGcLsjLrtnwkGbghGLWpN_dkSN4mVoMe622TMRx5gC9XJHqY-kMHIIUFs2s2jWTUFQFx7YfV0XoNFQScOg88tYSKhv6BXmmSfocOPuGCPIUmRwEsRUvFyrIoz70Ifq8vQdNOJy28zMQbgDRWUzvVpQo6JdUcGNHH2ELtF3A8Rnis2yZzzPk8"
              />
            </div>
            {/* Live Rate Floating Card */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-6 -left-6 bg-white rounded-xl p-6 shadow-[0_12px_24px_rgba(15,23,42,0.08)] border border-[#bccac0]/30 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-[#dae2fd] flex items-center justify-center text-[#006948]">
                <TrendingUpIcon />
              </div>
              <div>
                <div className="text-xs font-semibold tracking-wider text-[#5c647a] uppercase font-['Inter']">
                  Live Rate USD
                </div>
                <div className="font-['Manrope'] font-bold text-xl md:text-2xl tracking-tight text-[#0b1c30]">
                  Rp 15.420
                </div>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="bg-white py-16 md:py-20 px-6 border-y border-[#bccac0]/20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-['Manrope'] text-3xl md:text-[32px] md:leading-[40px] tracking-[-0.01em] font-semibold text-[#0b1c30] mb-2">
                Mengapa Memilih Kami?
              </h2>
              <p className="font-['Inter'] text-base text-[#5c647a] max-w-[600px] mx-auto leading-relaxed">
                Standar baru dalam layanan finansial. Cepat, aman, dan transparan.
              </p>
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {/* Feature Card 1 */}
              <motion.div
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                className="bg-[#f8f9ff] rounded-xl p-6 shadow-[0_4px_12px_rgba(15,23,42,0.05)] border border-[#bccac0]/30 hover:shadow-[0_12px_24px_rgba(15,23,42,0.08)] transition-all duration-200 group"
              >
                <div className="w-12 h-12 bg-[#dce9ff] rounded-lg flex items-center justify-center text-[#006948] mb-6 group-hover:bg-[#006948] group-hover:text-white transition-colors duration-200">
                  <TimerIcon />
                </div>
                <h3 className="font-['Manrope'] text-xl md:text-2xl font-semibold tracking-tight text-[#0b1c30] mb-2">
                  Hemat Waktu
                </h3>
                <p className="font-['Inter'] text-sm text-[#5c647a] leading-relaxed">
                  Kunci nilai tukar secara online dan ambil uang Anda tanpa perlu mengantre di lokasi.
                </p>
              </motion.div>

              {/* Feature Card 2 */}
              <motion.div
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                className="bg-[#f8f9ff] rounded-xl p-6 shadow-[0_4px_12px_rgba(15,23,42,0.05)] border border-[#bccac0]/30 hover:shadow-[0_12px_24px_rgba(15,23,42,0.08)] transition-all duration-200 group"
              >
                <div className="w-12 h-12 bg-[#dce9ff] rounded-lg flex items-center justify-center text-[#006948] mb-6 group-hover:bg-[#006948] group-hover:text-white transition-colors duration-200">
                  <MapPinIcon />
                </div>
                <h3 className="font-['Manrope'] text-xl md:text-2xl font-semibold tracking-tight text-[#0b1c30] mb-2">
                  Lokasi Strategis
                </h3>
                <p className="font-['Inter'] text-sm text-[#5c647a] leading-relaxed">
                  Jaringan cabang kami tersebar di pusat bisnis dan area premium untuk aksesibilitas maksimal.
                </p>
              </motion.div>

              {/* Feature Card 3 */}
              <motion.div
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                className="bg-[#f8f9ff] rounded-xl p-6 shadow-[0_4px_12px_rgba(15,23,42,0.05)] border border-[#bccac0]/30 hover:shadow-[0_12px_24px_rgba(15,23,42,0.08)] transition-all duration-200 group"
              >
                <div className="w-12 h-12 bg-[#dce9ff] rounded-lg flex items-center justify-center text-[#006948] mb-6 group-hover:bg-[#006948] group-hover:text-white transition-colors duration-200">
                  <ShieldIcon />
                </div>
                <h3 className="font-['Manrope'] text-xl md:text-2xl font-semibold tracking-tight text-[#0b1c30] mb-2">
                  Transparansi Dana
                </h3>
                <p className="font-['Inter'] text-sm text-[#5c647a] leading-relaxed">
                  Tidak ada biaya tersembunyi. Nilai yang Anda lihat adalah nilai yang Anda dapatkan dengan keamanan tingkat bank.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* PROCESS SECTION */}
        <section className="py-16 md:py-20 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-['Manrope'] text-3xl md:text-[32px] md:leading-[40px] tracking-[-0.01em] font-semibold text-[#0b1c30] mb-2">
              Proses Sederhana
            </h2>
            <p className="font-['Inter'] text-base text-[#5c647a] max-w-[600px] mx-auto leading-relaxed">
              Tiga langkah mudah untuk menyelesaikan transaksi Anda.
            </p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-12 relative"
          >
            {/* Dashed Connecting Line for desktop */}
            <div className="hidden md:block absolute top-8 left-[15%] right-[15%] h-[2px] bg-[#bccac0]/30 -z-10"></div>

            {/* Step 1 */}
            <motion.div variants={fadeInUp} className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#00855d] text-[#f5fff7] rounded-full flex items-center justify-center font-['Manrope'] font-bold text-xl shadow-[0_4px_12px_rgba(15,23,42,0.05)] mb-6 ring-4 ring-[#f8f9ff]">
                1
              </div>
              <h3 className="font-['Manrope'] text-xl md:text-2xl font-semibold tracking-tight text-[#0b1c30] mb-2">
                Pilih Pecahan & Lokasi
              </h3>
              <p className="font-['Inter'] text-sm text-[#5c647a] leading-relaxed max-w-[280px]">
                Tentukan mata uang, jumlah yang dibutuhkan, dan pilih cabang terdekat untuk pengambilan.
              </p>
            </motion.div>

            {/* Step 2 */}
            <motion.div variants={fadeInUp} className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#00855d] text-[#f5fff7] rounded-full flex items-center justify-center font-['Manrope'] font-bold text-xl shadow-[0_4px_12px_rgba(15,23,42,0.05)] mb-6 ring-4 ring-[#f8f9ff]">
                2
              </div>
              <h3 className="font-['Manrope'] text-xl md:text-2xl font-semibold tracking-tight text-[#0b1c30] mb-2">
                Ajukan Pesanan
              </h3>
              <p className="font-['Inter'] text-sm text-[#5c647a] leading-relaxed max-w-[280px]">
                Kunci nilai tukar secara real-time dan selesaikan pembayaran melalui metode yang aman.
              </p>
            </motion.div>

            {/* Step 3 */}
            <motion.div variants={fadeInUp} className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#00855d] text-[#f5fff7] rounded-full flex items-center justify-center font-['Manrope'] font-bold text-xl shadow-[0_4px_12px_rgba(15,23,42,0.05)] mb-6 ring-4 ring-[#f8f9ff]">
                3
              </div>
              <h3 className="font-['Manrope'] text-xl md:text-2xl font-semibold tracking-tight text-[#0b1c30] mb-2">
                Ambil di Lokasi
              </h3>
              <p className="font-['Inter'] text-sm text-[#5c647a] leading-relaxed max-w-[280px]">
                Tunjukkan kode booking di cabang pilihan Anda dan bawa pulang mata uang Anda tanpa antre.
              </p>
            </motion.div>
          </motion.div>
        </section>

        {/* CTA SECTION */}
        <section className="px-6 md:px-8 py-12 mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl mx-auto bg-[#00855d] rounded-xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-[0_12px_24px_rgba(15,23,42,0.08)] relative overflow-hidden"
          >
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-[#006948] rounded-full blur-3xl opacity-50 pointer-events-none"></div>
            <div className="z-10 flex-1">
              <h2 className="font-['Manrope'] text-3xl md:text-[32px] md:leading-[40px] tracking-[-0.01em] font-bold text-[#f5fff7] mb-2">
                Siap Bertransaksi?
              </h2>
              <p className="font-['Inter'] text-base text-[#f5fff7]/90 leading-relaxed max-w-[520px]">
                Jangan biarkan fluktuasi merugikan Anda. Amankan nilai tukar terbaik hari ini dengan PecahUang.id.
              </p>
            </div>
            <div className="z-10 shrink-0">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="bg-white hover:bg-slate-50 text-[#006948] font-semibold text-xs tracking-widest px-8 py-4 rounded-lg shadow-[0_4px_12px_rgba(15,23,42,0.05)] hover:shadow-[0_8px_16px_rgba(15,23,42,0.06)] transition-all duration-200 ease-in-out uppercase whitespace-nowrap"
              >
                Mulai Pertukaran
              </motion.button>
            </div>
          </motion.div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 w-full">
        <div className="flex flex-col md:flex-row justify-between items-center px-8 py-12 max-w-7xl mx-auto w-full gap-6 font-['Manrope'] text-sm">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="text-lg font-bold text-slate-900 dark:text-white">PecahUang.id</div>
            <div className="text-[#5c647a] dark:text-slate-400 text-center md:text-left">
              © 2024 PecahUang.id. Licensed Financial Services Provider.
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <a className="text-[#5c647a] dark:text-slate-400 hover:text-[#00855d] dark:hover:text-[#68dba9] underline-offset-4 hover:underline transition-all duration-200" href="#">Privacy Policy</a>
            <a className="text-[#5c647a] dark:text-slate-400 hover:text-[#00855d] dark:hover:text-[#68dba9] underline-offset-4 hover:underline transition-all duration-200" href="#">Terms of Service</a>
            <a className="text-[#5c647a] dark:text-slate-400 hover:text-[#00855d] dark:hover:text-[#68dba9] underline-offset-4 hover:underline transition-all duration-200" href="#">FAQ</a>
            <a className="text-[#5c647a] dark:text-slate-400 hover:text-[#00855d] dark:hover:text-[#68dba9] underline-offset-4 hover:underline transition-all duration-200" href="#">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}