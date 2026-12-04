import React, { useState } from 'react';
import { Motorcycle } from '@/data/motorcycle-data';
import { MotorcyclePlaceholder } from './MotorcyclePlaceholder';
import { X, ArrowRight, MessageCircle } from 'lucide-react';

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
    const [dpPercent, setDpPercent] = useState<number>(20);
    const [tenorMonths, setTenorMonths] = useState<number>(36);

    if (!isOpen || !motorcycle) return null;

    const price = motorcycle.price;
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

    const waMessage = encodeURIComponent(
        `Halo Global Padjajaran Otomotif, saya tertarik ingin mengetahui informasi ketersediaan unit ${motorcycle.brand} ${motorcycle.name} (${motorcycle.formattedPrice}). Mohon bantu info proses pembeliannya.`
    );

    const specs = [
        { label: 'Mesin', value: motorcycle.powertrain },
        { label: 'Tenaga', value: motorcycle.power },
        { label: 'Torsi', value: motorcycle.torque },
        { label: 'Transmisi', value: motorcycle.transmission },
        { label: 'Pengereman', value: motorcycle.brakes },
        { label: 'Kapasitas', value: motorcycle.capacity },
        { label: 'Bobot', value: motorcycle.weight },
        { label: 'Garansi', value: motorcycle.warranty },
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div onClick={onClose} className="fixed inset-0 bg-black/50 backdrop-blur-sm" />

            <div className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-lg border border-slate-200 bg-white/95 backdrop-blur-md text-[#0F172A] shadow-xl">
                <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
                    <span className="text-xs font-bold text-[#A31212]">
                        {motorcycle.brand} · {motorcycle.category}
                    </span>
                    <button
                        onClick={onClose}
                        className="rounded p-1 text-slate-400 hover:text-[#0F172A]"
                        aria-label="Tutup"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                        <MotorcyclePlaceholder
                            brand={motorcycle.brand}
                            category={motorcycle.category}
                            isElectric={motorcycle.isElectric}
                            modelName={motorcycle.name}
                        />

                        <div>
                            <h2 className="font-heading text-2xl font-extrabold text-[#0F172A]">
                                {motorcycle.name}
                            </h2>
                            <p className="mt-1 font-heading text-xl font-extrabold text-[#A31212]">
                                {motorcycle.formattedPrice}{' '}
                                <span className="text-xs font-normal text-slate-500">(OTR)</span>
                            </p>
                            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-600">
                                {motorcycle.description}
                            </p>

                            <div className="mt-4 pt-3 border-t border-slate-100">
                                <span className="block text-xs font-semibold text-slate-500 mb-1.5">
                                    Warna Tersedia:
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                    {motorcycle.colors.map((c) => (
                                        <span
                                            key={c}
                                            className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-700"
                                        >
                                            {c}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                        {specs.map((s) => (
                            <div
                                key={s.label}
                                className="rounded border border-slate-200 bg-slate-50 p-3"
                            >
                                <span className="block text-[10px] font-semibold uppercase text-slate-500">
                                    {s.label}
                                </span>
                                <span className="mt-1 block font-bold text-[#0F172A]">{s.value}</span>
                            </div>
                        ))}
                    </div>

                    <div className="rounded border border-slate-200 bg-slate-50 p-5">
                        <h3 className="font-heading text-sm font-bold text-[#0F172A] mb-4">
                            Simulasi Cicilan Kredit
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                            <div>
                                <label className="block text-xs text-slate-600 mb-2">
                                    DP: {dpPercent}% ({formatCurrency(dpAmount)})
                                </label>
                                <div className="grid grid-cols-3 gap-2">
                                    {[10, 20, 30].map((dp) => (
                                        <button
                                            key={dp}
                                            onClick={() => setDpPercent(dp)}
                                            className={`rounded border py-1.5 text-xs font-bold ${
                                                dpPercent === dp
                                                    ? 'border-[#A31212] bg-[#A31212] text-white'
                                                    : 'border-slate-300 bg-white text-[#0F172A] hover:border-slate-400'
                                            }`}
                                        >
                                            {dp}%
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs text-slate-600 mb-2">
                                    Tenor: {tenorMonths} Bulan
                                </label>
                                <div className="grid grid-cols-3 gap-2">
                                    {[12, 24, 36].map((tenor) => (
                                        <button
                                            key={tenor}
                                            onClick={() => setTenorMonths(tenor)}
                                            className={`rounded border py-1.5 text-xs font-bold ${
                                                tenorMonths === tenor
                                                    ? 'border-[#A31212] bg-[#A31212] text-white'
                                                    : 'border-slate-300 bg-white text-[#0F172A] hover:border-slate-400'
                                            }`}
                                        >
                                            {tenor} Bln
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="rounded border border-slate-200 bg-white p-3">
                                <span className="block text-[11px] text-slate-500">
                                    Estimasi Cicilan
                                </span>
                                <span className="font-heading text-lg font-extrabold text-[#A31212]">
                                    {formatCurrency(monthlyInstallment)}
                                    <span className="text-xs font-normal text-slate-500"> / bln</span>
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-end gap-3">
                        <button
                            onClick={onClose}
                            className="w-full sm:w-auto rounded border border-slate-300 px-5 py-2.5 text-xs font-bold text-[#0F172A] hover:bg-slate-50"
                        >
                            Tutup
                        </button>

                        <a
                            href={`https://wa.me/6281234567890?text=${waMessage}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded bg-[#A31212] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#850E0E]"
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
