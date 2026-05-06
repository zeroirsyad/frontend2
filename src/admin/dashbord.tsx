"use client";

import React from 'react';
import { motion } from 'framer-motion';
import {
    LayoutDashboard,
    History,
    MapPin,
    TrendingUp,
    Wallet,
    Hourglass,
    CheckCircle2,
    Filter,
    Calendar,
    ChevronRight,
    ArrowUpRight
} from 'lucide-react';

/**
 * PecahUang.id - Dashboard
 * Aesthetic: Industrial Utilitarian with Refined Accents.
 * Built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.
 */

// --- Types & Data ---
interface Transaction {
    id: string;
    denomination: string;
    count: number;
    total: number;
    location: string;
    status: 'Menunggu' | 'Selesai' | 'Dibatalkan';
}

const transactions: Transaction[] = [
    { id: '#PU-9821A', denomination: 'Rp 10.000', count: 500, total: 5000000, location: 'Cabang Sudirman', status: 'Menunggu' },
    { id: '#PU-8710B', denomination: 'Rp 50.000', count: 200, total: 10000000, location: 'Pusat Kebon Jeruk', status: 'Selesai' },
    { id: '#PU-8605C', denomination: 'Rp 2.000', count: 1000, total: 2000000, location: 'Cabang Thamrin', status: 'Dibatalkan' },
    { id: '#PU-8501D', denomination: 'Rp 100.000', count: 50, total: 5000000, location: 'Pusat Kebon Jeruk', status: 'Selesai' },
];

const stats = [
    { label: 'Total Penukaran', value: '24', sub: 'Sepanjang waktu', icon: Wallet, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Menunggu Proses', value: '3', sub: 'Membutuhkan aksi', icon: Hourglass, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Selesai', value: '19', sub: 'Transaksi berhasil', icon: CheckCircle2, color: 'text-blue-600', bg: 'bg-blue-50' },
];

// --- Animation Variants ---
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } as const }
};

export default function Dashboard() {
    return (
        <div className="min-h-screen bg-[#f8f9ff] text-[#0b1c30] font-sans selection:bg-emerald-100 selection:text-emerald-900">
            {/* Background Texture Overlay */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

            {/* Navigation */}
            <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md px-6 md:px-12 py-4 flex justify-between items-center">
                <div className="flex items-center gap-10">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2 text-xl font-extrabold tracking-tighter"
                    >
                        <div className="w-8 h-8 bg-emerald-700 rounded flex items-center justify-center text-white">
                            <TrendingUp size={18} strokeWidth={3} />
                        </div>
                        <span className="font-display">PecahUang.id</span>
                    </motion.div>

                    <ul className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-500 uppercase tracking-widest text-[11px]">
                        <li className="hover:text-emerald-700 cursor-pointer transition-colors">Rates</li>
                        <li className="hover:text-emerald-700 cursor-pointer transition-colors">Locations</li>
                        <li className="text-emerald-700 relative">
                            History
                            <motion.div layoutId="nav-active" className="absolute -bottom-6 left-0 right-0 h-1 bg-emerald-700 rounded-t-full" />
                        </li>
                    </ul>
                </div>

                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-emerald-700 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-emerald-700/10 hover:bg-emerald-800 transition-all"
                >
                    Book Now
                </motion.button>
            </nav>

            {/* Main Content */}
            <main className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-16">

                {/* Page Header */}
                <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                        <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-3 font-display">Dashboard</h1>
                        <p className="text-slate-500 font-medium max-w-md">Ringkasan aktivitas penukaran uang Anda untuk periode bulan Mei 2024.</p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center gap-3 bg-white border border-slate-200 px-4 py-2 rounded-xl text-slate-500 text-sm font-medium shadow-sm"
                    >
                        <Calendar size={16} className="text-emerald-600" />
                        <span>Terakhir diperbarui: <span className="text-slate-900">Hari ini, 09:41 WIB</span></span>
                    </motion.div>
                </header>

                {/* Stats Grid */}
                <motion.section
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
                >
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            variants={itemVariants}
                            whileHover={{ y: -5 }}
                            className="bg-white p-8 rounded-3xl border border-slate-200 shadow-[0_10px_30px_rgba(0,0,0,0.02)] flex flex-col justify-between group cursor-default"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 group-hover:text-emerald-600 transition-colors">
                                    {stat.label}
                                </span>
                                <div className={`${stat.bg} ${stat.color} p-3 rounded-2xl transition-transform group-hover:rotate-6`}>
                                    <stat.icon size={22} />
                                </div>
                            </div>
                            <div>
                                <div className="text-5xl font-black font-display tracking-tighter mb-2">{stat.value}</div>
                                <p className="text-slate-400 text-sm font-medium flex items-center gap-1">
                                    {stat.sub}
                                    <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.section>

                {/* Transaction Table */}
                <motion.section
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    className="bg-white rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-200/20 overflow-hidden"
                >
                    {/* Table Header */}
                    <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-6 bg-emerald-600 rounded-full" />
                            <h2 className="text-lg font-bold tracking-tight">Daftar Riwayat Penukaran</h2>
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
                            <Filter size={16} />
                            Filter
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-white border-b border-slate-100">
                                    {['ID Pesanan', 'Pecahan', 'Jumlah', 'Total Dana', 'Lokasi', 'Status'].map((th) => (
                                        <th key={th} className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                                            {th}
                                        </th>
                                    ))}
                                    <th className="px-8 py-5" />
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {transactions.map((tx, i) => (
                                    <motion.tr
                                        key={tx.id}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.4 + (i * 0.1) }}
                                        className="hover:bg-slate-50/50 transition-colors group cursor-pointer"
                                    >
                                        <td className="px-8 py-6">
                                            <span className="font-mono font-bold text-emerald-800 text-sm">{tx.id}</span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-lg text-xs font-black ring-1 ring-emerald-100">
                                                {tx.denomination}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-sm font-medium text-slate-600">{tx.count} Lembar</td>
                                        <td className="px-8 py-6">
                                            <span className="text-sm font-black tracking-tight">
                                                {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(tx.total)}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-sm font-medium text-slate-500 flex items-center gap-2">
                                            <MapPin size={14} className="text-slate-300" />
                                            {tx.location}
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className={`
                        inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider
                        ${tx.status === 'Selesai' ? 'bg-emerald-100 text-emerald-800' : ''}
                        ${tx.status === 'Menunggu' ? 'bg-amber-100 text-amber-800' : ''}
                        ${tx.status === 'Dibatalkan' ? 'bg-slate-100 text-slate-500' : ''}
                      `}>
                                                <div className={`w-1.5 h-1.5 rounded-full ${tx.status === 'Selesai' ? 'bg-emerald-600' :
                                                    tx.status === 'Menunggu' ? 'bg-amber-600' : 'bg-slate-400'
                                                    }`} />
                                                {tx.status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <ChevronRight size={18} className="text-slate-300 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Table Footer */}
                    <div className="px-8 py-5 bg-slate-50/50 border-t border-slate-100 flex justify-center">
                        <button className="text-xs font-bold text-emerald-700 uppercase tracking-widest hover:underline transition-all">
                            Lihat Semua Riwayat
                        </button>
                    </div>
                </motion.section>
            </main>

            {/* Decorative Bottom Line */}
            <div className="fixed bottom-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 z-50" />
        </div>
    );
}