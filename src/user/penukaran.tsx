import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  ChevronDown,
  ArrowRight,
  Banknote,
  MapPin,
  CheckCircle2,
  History,
  Map as MapIcon,
  TrendingUp,
  AlertCircle,
  Loader,
} from "lucide-react";
import { exchangeApi } from "../services/api";

/**
 * PecahUang.id - Exchange Form
 * A refined, industrial-utilitarian interface for currency denomination exchange.
 * Integrated with backend API.
 */

// --- Types ---
type Denomination = 2000 | 10000 | 50000 | 100000;

interface ExchangeState {
  denomination: Denomination;
  amount: number;
  locationId: string;
}

interface Location {
  _id: string;
  branchName: string;
  address: string;
}

// --- Utils ---
const formatIDR = (amount: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);
};
const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } as const,
  },
};
export default function ExchangeFormPage() {
  const [formData, setFormData] = useState<ExchangeState>({
    denomination: 50000,
    amount: 0,
    locationId: "",
  });

  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{
    orderId: string;
    totalAmount: number;
  } | null>(null);

  const totalAmount = useMemo(() => {
    return formData.denomination * (formData.amount || 0);
  }, [formData]);

  // Fetch locations on mount
  useEffect(() => {
    const fetchLocations = async () => {
      try {
        setLoading(true);
        // akan menggunakan lokasi API endpoint jika sudah di-implement
        // untuk saat ini, menggunakan mock data
        setLocations([
          {
            _id: "loc-001",
            branchName: "Cabang Sudirman",
            address: "Jakarta Pusat",
          },
          {
            _id: "loc-002",
            branchName: "Cabang Kemang",
            address: "Jakarta Selatan",
          },
          { _id: "loc-003", branchName: "Cabang BSD", address: "Tangerang" },
        ]);
      } catch (err) {
        console.error("Error fetching locations:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchLocations();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.amount || !formData.locationId) {
      setError("Silakan isi semua field yang diperlukan");
      return;
    }

    try {
      setSubmitting(true);
      setError(null);

      const response = await exchangeApi.createRequest({
        denomination: formData.denomination,
        quantity: formData.amount,
        locationId: formData.locationId,
      });

      setSuccess({
        orderId: response.data.orderId,
        totalAmount: response.data.totalAmount,
      });

      // Reset form after delay
      setTimeout(() => {
        setFormData({ denomination: 50000, amount: 0, locationId: "" });
        setSuccess(null);
      }, 5000);
    } catch (err: any) {
      console.error("Submit error:", err);
      setError(
        err.response?.data?.message ||
          "Gagal membuat pesanan. Silakan coba lagi.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.1,
      } as const,
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="min-h-screen bg-[#f8f9ff] text-[#0b1c30] font-sans selection:bg-emerald-100">
      {/* Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[9999] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md px-6 md:px-12 py-4 flex justify-between items-center">
        <div className="flex items-center gap-8">
          <motion.a
            href="#"
            className="flex items-center gap-2 text-xl font-bold tracking-tight text-[#0b1c30]"
            whileHover={{ scale: 1.02 }}
          >
            <div className="bg-emerald-600 p-1.5 rounded-lg">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className="font-display">PecahUang.id</span>
          </motion.a>

          <div className="hidden md:flex items-center gap-6">
            {[
              { label: "Rates", icon: TrendingUp },
              { label: "Locations", icon: MapIcon },
              { label: "History", icon: History },
            ].map((item) => (
              <a
                key={item.label}
                href="#"
                className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-emerald-600 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <button className="bg-emerald-700 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-emerald-800 transition-all shadow-sm hover:shadow-emerald-100">
          Book Now
        </button>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12 md:py-20 flex justify-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="w-full max-w-[580px] bg-white rounded-3xl shadow-[0_20px_50px_rgba(11,28,48,0.05)] border border-slate-100 overflow-hidden relative"
        >
          {/* Top Industrial Accent */}
          <div className="h-1.5 w-full bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-500" />

          <div className="p-8 md:p-12">
            <header className="mb-10">
              <motion.h1
                variants={itemVariants}
                className="text-3xl md:text-4xl font-extrabold text-[#0b1c30] tracking-tight mb-3 font-display"
              >
                Exchange Form
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="text-slate-500 leading-relaxed"
              >
                Silakan isi detail di bawah untuk mengajukan penukaran uang.
                Pastikan data yang dimasukkan sudah benar.
              </motion.p>
            </header>

            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              {/* Denomination Selection */}
              <motion.div variants={itemVariants} className="space-y-4">
                <label className="text-[11px] font-bold uppercase tracking-[0.15em] text-emerald-700 flex items-center gap-2">
                  <div className="w-4 h-[1px] bg-emerald-700/30" />
                  Pilih Pecahan
                </label>
                <div className="grid grid-cols-2 gap-4">
                  {[50000, 100000].map((val) => (
                    <label key={val} className="group relative cursor-pointer">
                      <input
                        type="radio"
                        name="denomination"
                        className="peer sr-only"
                        checked={formData.denomination === val}
                        onChange={() =>
                          setFormData({
                            ...formData,
                            denomination: val as Denomination,
                          })
                        }
                      />
                      <div className="h-full p-6 rounded-2xl border-2 border-slate-100 bg-slate-50/50 transition-all duration-300 group-hover:border-emerald-200 peer-checked:border-emerald-600 peer-checked:bg-emerald-50/30 flex flex-col items-center justify-center text-center">
                        <span className="text-xl font-bold text-emerald-900 mb-1">
                          {val === 50000 ? "Rp 50k" : "Rp 100k"}
                        </span>
                        <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                          {val === 50000 ? "Pecahan Sedang" : "Pecahan Besar"}
                        </span>
                      </div>
                      <AnimatePresence>
                        {formData.denomination === val && (
                          <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            className="absolute -top-2 -right-2 bg-emerald-600 text-white rounded-full p-1 shadow-lg"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </label>
                  ))}
                </div>
              </motion.div>

              {/* Amount Input */}
              <motion.div variants={itemVariants} className="space-y-3">
                <label
                  htmlFor="amount"
                  className="text-[11px] font-bold uppercase tracking-[0.15em] text-emerald-700 flex items-center gap-2"
                >
                  <div className="w-4 h-[1px] bg-emerald-700/30" />
                  Jumlah Lembar
                </label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors">
                    <Banknote className="w-5 h-5" />
                  </div>
                  <input
                    id="amount"
                    type="number"
                    min="1"
                    placeholder="Masukkan jumlah lembar"
                    value={formData.amount || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        amount: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 bg-white focus:ring-4 focus:ring-emerald-50 focus:border-emerald-600 outline-none transition-all text-lg font-medium placeholder:text-slate-300"
                  />
                </div>
              </motion.div>

              {/* Location Select */}
              <motion.div variants={itemVariants} className="space-y-3">
                <label
                  htmlFor="location"
                  className="text-[11px] font-bold uppercase tracking-[0.15em] text-emerald-700 flex items-center gap-2"
                >
                  <div className="w-4 h-[1px] bg-emerald-700/30" />
                  Lokasi Penukaran
                </label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <select
                    id="location"
                    value={formData.locationId}
                    onChange={(e) =>
                      setFormData({ ...formData, locationId: e.target.value })
                    }
                    className="w-full pl-12 pr-10 py-4 rounded-xl border border-slate-200 bg-white focus:ring-4 focus:ring-emerald-50 focus:border-emerald-600 outline-none appearance-none transition-all font-medium cursor-pointer"
                  >
                    <option value="" disabled>
                      Pilih Cabang
                    </option>
                    <option value="jakarta-pusat">
                      Cabang Sudirman (Jakarta Pusat)
                    </option>
                    <option value="jakarta-selatan">
                      Cabang Kemang (Jakarta Selatan)
                    </option>
                    <option value="tangerang">Cabang BSD (Tangerang)</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </div>
              </motion.div>

              {/* Summary Section */}
              <motion.div
                variants={itemVariants}
                className="bg-slate-900 rounded-2xl p-6 text-white overflow-hidden relative"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-10 -mt-10" />
                <div className="relative flex justify-between items-center">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 block mb-1">
                      Total Dana yang Disiapkan
                    </span>
                    <span className="text-2xl font-bold font-display tracking-tight">
                      {formatIDR(totalAmount)}
                    </span>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border border-white/10">
                    Estimasi
                  </div>
                </div>
              </motion.div>

              {/* CTA Button */}
              <motion.button
                variants={itemVariants}
                whileHover={!submitting ? { scale: 1.01 } : {}}
                whileTap={!submitting ? { scale: 0.98 } : {}}
                type="submit"
                disabled={submitting || loading}
                className="w-full py-5 bg-emerald-600 text-white rounded-2xl font-bold text-lg flex justify-center items-center gap-3 shadow-[0_10px_30px_rgba(5,150,105,0.2)] hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all group"
              >
                {submitting ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" />
                    Memproses...
                  </>
                ) : (
                  <>
                    Ajukan Pesanan
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </motion.button>
            </form>
          </div>
        </motion.div>
      </main>

      {/* Visual Footer Decor */}
      <div className="fixed bottom-0 left-0 w-full h-1 bg-slate-200/50" />
    </div>
  );
}
