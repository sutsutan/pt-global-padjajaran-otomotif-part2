import React, { useState } from 'react';
import { X, ShieldCheck, ArrowRight, MessageCircle } from 'lucide-react';
import { MOTORCYCLES } from '@/data/motorcycle-data';

interface CreditCalculatorModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const CreditCalculatorModal: React.FC<CreditCalculatorModalProps> = ({
    isOpen,
    onClose,
}) => {
    if (!isOpen) return null;

    const [selectedMotorId, setSelectedMotorId] = useState<string>(MOTORCYCLES[0].id);
    const [dpPercent, setDpPercent] = useState<number>(20);
    const [tenorMonths, setTenorMonths] = useState<number>(36);

    const currentMotor = MOTORCYCLES.find((m) => m.id === selectedMotorId) || MOTORCYCLES[0];
    const price = currentMotor.price;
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

    const waText = encodeURIComponent(
        `Halo Global Padjajaran Otomotif, saya telah menghitung simulasi cicilan untuk ${currentMotor.brand} ${currentMotor.name} dengan DP ${dpPercent}% (${formatCurrency(dpAmount)}) dan tenor ${tenorMonths} bulan. Mohon dibantu untuk proses persyaratannya.`
    );

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <div onClick={onClose} className="fixed inset-0 bg-slate-950/80 backdrop-blur-md" />

            <div className="relative z-10 w-full max-w-2xl rounded-3xl bg-slate-900/90 backdrop-blur-xl text-white shadow-2xl border border-white/20">
                <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                    <div className="flex items-center gap-2">
                        <ShieldCheck className="h-5 w-5 text-red-400" />
                        <h2 className="font-heading text-lg font-extrabold text-white">
                            Simulasi Cicilan Kredit Motor
                        </h2>
                    </div>
                    <button onClick={onClose} className="rounded-full p-1 text-slate-300 hover:text-white">
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <div className="p-6 space-y-5">
                    <div>
                        <label className="block text-xs font-bold text-slate-300 mb-1.5">
                            Pilih Model Motor:
                        </label>
                        <select
                            value={selectedMotorId}
                            onChange={(e) => setSelectedMotorId(e.target.value)}
                            className="w-full rounded-xl border border-white/20 bg-slate-800/80 px-3.5 py-2.5 text-xs font-bold text-white focus:border-red-500 focus:outline-none"
                        >
                            {MOTORCYCLES.map((m) => (
                                <option key={m.id} value={m.id} className="bg-slate-900 text-white">
                                    [{m.brand}] {m.name} - {m.formattedPrice}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-300 mb-1.5">
                                Uang Muka (DP): {dpPercent}%
                            </label>
                            <div className="grid grid-cols-3 gap-2">
                                {[10, 20, 30].map((dp) => (
                                    <button
                                        key={dp}
                                        onClick={() => setDpPercent(dp)}
                                        className={`rounded-xl border py-2 text-xs font-bold transition-all ${
                                            dpPercent === dp
                                                ? 'border-red-500 bg-red-600 text-white shadow-md'
                                                : 'border-white/15 bg-white/10 text-slate-300 hover:bg-white/20'
                                        }`}
                                    >
                                        {dp}%
                                    </button>
                                ))}
                            </div>
                            <span className="mt-1 block text-[11px] text-slate-400 font-medium">
                                Nominal DP: {formatCurrency(dpAmount)}
                            </span>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-300 mb-1.5">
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
                                                : 'border-white/15 bg-white/10 text-slate-300 hover:bg-white/20'
                                        }`}
                                    >
                                        {tenor} Bln
                                    </button>
                                ))}
                            </div>
                            <span className="mt-1 block text-[11px] text-slate-400 font-medium">
                                Estimasi Bunga 8% p.a. Flat
                            </span>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-red-500/30 bg-red-950/30 backdrop-blur-md p-5 text-center">
                        <span className="text-xs font-bold uppercase text-slate-300">
                            Estimasi Cicilan Bulanan: {currentMotor.name}
                        </span>
                        <p className="font-heading text-3xl font-extrabold text-red-400 mt-1">
                            {formatCurrency(monthlyInstallment)}
                            <span className="text-sm font-normal text-slate-300"> / bulan</span>
                        </p>
                        <p className="text-[11px] text-slate-400 mt-2 font-medium">
                            *Perhitungan estimasi tidak mengikat dan dapat disesuaikan dengan program promo leasing rekanan resmi GPO.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
                        <button
                            onClick={onClose}
                            className="w-full sm:w-auto rounded-xl border border-white/20 px-5 py-2 text-xs font-bold text-slate-300 hover:bg-white/10"
                        >
                            Tutup
                        </button>
                        <a
                            href={`https://wa.me/6281234567890?text=${waText}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-2 text-xs font-bold text-white hover:bg-red-700 shadow-lg shadow-red-600/30 border border-red-500/50"
                        >
                            <MessageCircle className="h-4 w-4" />
                            <span>Ajukan Pembiayaan via WhatsApp</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};
