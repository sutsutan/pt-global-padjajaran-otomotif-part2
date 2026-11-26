import React, { useState } from 'react';
import { Motorcycle } from '@/data/motorcycle-data';
import { MotorcyclePlaceholder } from './MotorcyclePlaceholder';
import { X, CheckCircle2, ShieldCheck, ArrowRight, MessageCircle } from 'lucide-react';

interface MotorcycleDetailModalProps {
    motorcycle: Motorcycle | null;
    isOpen: boolean;
    onClose: () => void;
}

export const MotorcycleDetailModal: React.FC<MotorcycleDetailModalProps> = ({
    motorcycle,
    isOpen,
    onClose,
}) => {
    if (!isOpen || !motorcycle) return null;

    const [dpPercent, setDpPercent] = useState<number>(20);
    const [tenorMonths, setTenorMonths] = useState<number>(36);

    const price = motorcycle.price;
    const dpAmount = Math.round((price * dpPercent) / 100);
    const loanPrincipal = price - dpAmount;
    const interestTotal = loanPrincipal * 0.08 * (tenorMonths / 12);
    const monthlyInstallment = Math.round((loanPrincipal + interestTotal) / tenorMonths);

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0,
        }).format(amount);
    };

    const waMessage = encodeURIComponent(
        `Halo Global Padjajaran Otomotif, saya tertarik ingin mengetahui informasi ketersediaan unit ${motorcycle.brand} ${motorcycle.name} (${motorcycle.formattedPrice}). Mohon bantu info proses pembeliannya.`
    );

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <div
                onClick={onClose}
                className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
            />

            {/* Modal Dialog Card (Frosted Glass) */}
            <div className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-slate-900/90 backdrop-blur-xl text-white shadow-2xl border border-white/20">
                
                {/* Header Bar */}
                <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-slate-900/80 px-6 py-4 backdrop-blur-md">
                    <div className="flex items-center gap-2.5">
                        <span className="rounded-full bg-red-500/20 border border-red-500/30 px-3 py-1 text-xs font-bold text-red-300">
                            {motorcycle.brand}
                        </span>
                        <span className="text-xs font-bold text-slate-300">
                            Kategori: {motorcycle.category}
                        </span>
                    </div>

                    <button
                        onClick={onClose}
                        className="rounded-full p-1.5 text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
                        aria-label="Tutup"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                    {/* Top Row: Visual 16:10 Placeholder + Core Specs */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                        <div>
                            <MotorcyclePlaceholder
                                brand={motorcycle.brand}
                                category={motorcycle.category}
                                isElectric={motorcycle.isElectric}
                                modelName={motorcycle.name}
                                className="w-full shadow-lg"
                            />
                            
                            <div className="mt-3 flex items-center justify-between text-xs text-slate-300 font-semibold">
                                <span className="flex items-center gap-1 text-emerald-400 font-bold">
                                    <CheckCircle2 className="h-4 w-4" />
                                    {motorcycle.tag}
                                </span>
                                <span>Unit Baru & Resmi Pabrikan</span>
                            </div>
                        </div>

                        <div className="flex flex-col justify-between">
                            <div>
                                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                                    {motorcycle.name}
                                </h2>
                                
                                <div className="mt-2.5 flex items-baseline gap-2">
                                    <span className="font-heading text-2xl font-extrabold text-red-400">
                                        {motorcycle.formattedPrice}
                                    </span>
                                    <span className="text-xs text-slate-300 font-semibold">
                                        (Estimasi OTR)
                                    </span>
                                </div>

                                <p className="mt-4 text-xs sm:text-sm leading-relaxed text-slate-300 font-medium">
                                    {motorcycle.description}
                                </p>
                            </div>

                            {/* Color Variants Pills */}
                            <div className="mt-5 pt-4 border-t border-white/10">
                                <span className="block text-xs font-bold text-slate-200 mb-2">
                                    Pilihan Warna Tersedia:
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                    {motorcycle.colors.map((c, i) => (
                                        <span
                                            key={i}
                                            className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200 backdrop-blur-sm"
                                        >
                                            {c}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Technical Specifications Matrix */}
                    <div className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur-sm p-5">
                        <h3 className="font-heading text-xs font-extrabold tracking-wider text-white uppercase mb-4">
                            Spesifikasi Teknis Pabrikan
                        </h3>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                            <div className="rounded-xl border border-white/10 bg-slate-800/60 p-3">
                                <span className="block text-[10px] text-slate-400 font-bold uppercase">Tipe Mesin</span>
                                <span className="font-extrabold text-white mt-1 block">
                                    {motorcycle.powertrain}
                                </span>
                            </div>

                            <div className="rounded-xl border border-white/10 bg-slate-800/60 p-3">
                                <span className="block text-[10px] text-slate-400 font-bold uppercase">Tenaga Maksimal</span>
                                <span className="font-extrabold text-white mt-1 block">
                                    {motorcycle.power}
                                </span>
                            </div>

                            <div className="rounded-xl border border-white/10 bg-slate-800/60 p-3">
                                <span className="block text-[10px] text-slate-400 font-bold uppercase">Torsi Maksimal</span>
                                <span className="font-extrabold text-white mt-1 block">
                                    {motorcycle.torque}
                                </span>
                            </div>

                            <div className="rounded-xl border border-white/10 bg-slate-800/60 p-3">
                                <span className="block text-[10px] text-slate-400 font-bold uppercase">Transmisi</span>
                                <span className="font-extrabold text-white mt-1 block">
                                    {motorcycle.transmission}
                                </span>
                            </div>

                            <div className="rounded-xl border border-white/10 bg-slate-800/60 p-3">
                                <span className="block text-[10px] text-slate-400 font-bold uppercase">Pengereman</span>
                                <span className="font-extrabold text-white mt-1 block">
                                    {motorcycle.brakes}
                                </span>
                            </div>

                            <div className="rounded-xl border border-white/10 bg-slate-800/60 p-3">
                                <span className="block text-[10px] text-slate-400 font-bold uppercase">Kapasitas / Jarak</span>
                                <span className="font-extrabold text-white mt-1 block">
                                    {motorcycle.capacity}
                                </span>
                            </div>

                            <div className="rounded-xl border border-white/10 bg-slate-800/60 p-3">
                                <span className="block text-[10px] text-slate-400 font-bold uppercase">Bobot Unit</span>
                                <span className="font-extrabold text-white mt-1 block">
                                    {motorcycle.weight}
                                </span>
                            </div>

                            <div className="rounded-xl border border-white/10 bg-slate-800/60 p-3">
                                <span className="block text-[10px] text-slate-400 font-bold uppercase">Garansi Resmi</span>
                                <span className="font-extrabold text-emerald-400 mt-1 block">
                                    {motorcycle.warranty}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Integrated Credit Simulator Calculator (Frosted Glass) */}
                    <div className="rounded-2xl border border-red-500/30 bg-red-950/30 backdrop-blur-md p-5">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="h-5 w-5 text-red-400" />
                                <h3 className="font-heading text-sm font-extrabold text-white">
                                    Simulasi Cicilan Kredit Cepat
                                </h3>
                            </div>
                            <span className="text-[11px] font-bold text-red-300 bg-red-500/20 border border-red-500/30 px-2.5 py-0.5 rounded-full">
                                Bunga Ringan & Proses Cepat
                            </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            <div>
                                <label className="block text-xs font-bold text-slate-300 mb-2">
                                    Uang Muka (DP): {dpPercent}% ({formatCurrency(dpAmount)})
                                </label>
                                <div className="grid grid-cols-3 gap-2">
                                    {[10, 20, 30].map((dp) => (
                                        <button
                                            key={dp}
                                            onClick={() => setDpPercent(dp)}
                                            className={`rounded-xl border py-2 text-xs font-bold transition-all ${
                                                dpPercent === dp
                                                    ? 'border-red-500 bg-red-600 text-white shadow-md'
                                                    : 'border-white/15 bg-white/10 text-slate-200 hover:bg-white/20'
                                            }`}
                                        >
                                            {dp}%
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-300 mb-2">
                                    Jangka Waktu: {tenorMonths} Bulan
                                </label>
                                <div className="grid grid-cols-3 gap-2">
                                    {[12, 24, 36].map((tenor) => (
                                        <button
                                            key={tenor}
                                            onClick={() => setTenorMonths(tenor)}
                                            className={`rounded-xl border py-2 text-xs font-bold transition-all ${
                                                tenorMonths === tenor
                                                    ? 'border-red-500 bg-red-600 text-white shadow-md'
                                                    : 'border-white/15 bg-white/10 text-slate-200 hover:bg-white/20'
                                            }`}
                                        >
                                            {tenor} Bln
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="rounded-2xl border border-white/20 bg-slate-900/80 p-3.5 flex flex-col justify-center shadow-lg">
                                <span className="text-[11px] font-bold text-slate-400 uppercase">
                                    Estimasi Cicilan Bulanan:
                                </span>
                                <span className="font-heading text-xl font-extrabold text-red-400 mt-0.5">
                                    {formatCurrency(monthlyInstallment)}
                                    <span className="text-xs font-normal text-slate-400"> / bulan</span>
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Bottom CTA Action Bar */}
                    <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
                        <button
                            onClick={onClose}
                            className="w-full sm:w-auto rounded-xl border border-white/20 px-5 py-2.5 text-xs font-bold text-slate-300 hover:bg-white/10 transition-colors"
                        >
                            Tutup
                        </button>

                        <a
                            href={`https://wa.me/6281234567890?text=${waMessage}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-2.5 text-xs font-bold text-white shadow-lg shadow-red-600/40 hover:bg-red-700 transition-colors border border-red-500/50"
                        >
                            <MessageCircle className="h-4 w-4" />
                            <span>Hubungi Sales via WhatsApp</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};
