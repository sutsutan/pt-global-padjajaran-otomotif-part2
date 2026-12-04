import React, { useState } from 'react';
import { X, ArrowRight, MessageCircle } from 'lucide-react';
import { MOTORCYCLES } from '@/data/motorcycle-data';

interface CreditCalculatorModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const CreditCalculatorModal: React.FC<CreditCalculatorModalProps> = ({
    isOpen,
    onClose,
}) => {
    const [selectedMotorId, setSelectedMotorId] = useState<string>(MOTORCYCLES[0].id);
    const [dpPercent, setDpPercent] = useState<number>(20);
    const [tenorMonths, setTenorMonths] = useState<number>(36);

    if (!isOpen) return null;

    const currentMotor = MOTORCYCLES.find((m) => m.id === selectedMotorId) || MOTORCYCLES[0];
    const price = currentMotor.price;
    const dpAmount = Math.round((price * dpPercent) / 100);
    const loanPrincipal = price - dpAmount;
    const interestTotal = loanPrincipal * 0.08 * (tenorMonths / 12);
    const monthlyInstallment = Math.round((loanPrincipal + interestTotal) / tenorMonths);

    const formatCurrency = (amount: number) =>
        new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0,
        }).format(amount);

    const waText = encodeURIComponent(
        `Halo Global Padjajaran Otomotif, saya telah menghitung simulasi cicilan untuk ${currentMotor.brand} ${currentMotor.name} dengan DP ${dpPercent}% (${formatCurrency(dpAmount)}) dan tenor ${tenorMonths} bulan. Mohon dibantu untuk proses persyaratannya.`
    );

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div onClick={onClose} className="fixed inset-0 bg-black/50 backdrop-blur-sm" />

            <div className="relative z-10 w-full max-w-xl rounded-lg border border-slate-200 bg-white/95 backdrop-blur-md text-[#0F172A] shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                    <h2 className="font-heading text-base font-bold text-[#0F172A]">
                        Simulasi Cicilan Kredit Motor
                    </h2>
                    <button
                        onClick={onClose}
                        className="rounded p-1 text-slate-400 hover:text-[#0F172A]"
                        aria-label="Tutup"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <div className="p-6 space-y-5">
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Pilih Model Motor
                        </label>
                        <select
                            value={selectedMotorId}
                            onChange={(e) => setSelectedMotorId(e.target.value)}
                            className="w-full rounded border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold text-[#0F172A] focus:border-[#A31212] focus:outline-none"
                        >
                            {MOTORCYCLES.map((m) => (
                                <option key={m.id} value={m.id}>
                                    [{m.brand}] {m.name} - {m.formattedPrice}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                                Uang Muka (DP): {dpPercent}%
                            </label>
                            <div className="grid grid-cols-3 gap-2">
                                {[10, 20, 30].map((dp) => (
                                    <button
                                        key={dp}
                                        onClick={() => setDpPercent(dp)}
                                        className={`rounded border py-2 text-xs font-bold ${
                                            dpPercent === dp
                                                ? 'border-[#A31212] bg-[#A31212] text-white'
                                                : 'border-slate-300 bg-white text-[#0F172A] hover:border-slate-400'
                                        }`}
                                    >
                                        {dp}%
                                    </button>
                                ))}
                            </div>
                            <span className="mt-1.5 block text-[11px] text-slate-500">
                                Nominal DP: {formatCurrency(dpAmount)}
                            </span>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                                Tenor: {tenorMonths} Bulan
                            </label>
                            <div className="grid grid-cols-3 gap-2">
                                {[12, 24, 36].map((tenor) => (
                                    <button
                                        key={tenor}
                                        onClick={() => setTenorMonths(tenor)}
                                        className={`rounded border py-2 text-xs font-bold ${
                                            tenorMonths === tenor
                                                ? 'border-[#A31212] bg-[#A31212] text-white'
                                                : 'border-slate-300 bg-white text-[#0F172A] hover:border-slate-400'
                                        }`}
                                    >
                                        {tenor} Bln
                                    </button>
                                ))}
                            </div>
                            <span className="mt-1.5 block text-[11px] text-slate-500">
                                Estimasi Bunga 8% p.a. Flat
                            </span>
                        </div>
                    </div>

                    <div className="rounded border border-slate-200 bg-slate-50 p-5 text-center">
                        <span className="text-xs text-slate-500">
                            Estimasi Cicilan Bulanan ({currentMotor.name})
                        </span>
                        <p className="mt-1 font-heading text-2xl font-extrabold text-[#A31212]">
                            {formatCurrency(monthlyInstallment)}
                            <span className="text-xs font-normal text-slate-500"> / bulan</span>
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-end gap-3">
                        <button
                            onClick={onClose}
                            className="w-full sm:w-auto rounded border border-slate-300 px-5 py-2 text-xs font-bold text-[#0F172A] hover:bg-slate-50"
                        >
                            Tutup
                        </button>
                        <a
                            href={`https://wa.me/6281234567890?text=${waText}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded bg-[#A31212] px-5 py-2 text-xs font-bold text-white hover:bg-[#850E0E]"
                        >
                            <MessageCircle className="h-4 w-4" />
                            <span>Ajukan via WhatsApp</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};
