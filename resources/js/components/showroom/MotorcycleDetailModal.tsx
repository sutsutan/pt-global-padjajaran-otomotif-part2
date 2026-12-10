import React, { useState, useEffect } from 'react';
import { Motorcycle } from '@/data/motorcycle-data';
import { MotorcyclePlaceholder } from './MotorcyclePlaceholder';
import { getWhatsAppUrl } from '@/config/contact';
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
    const [selectedColor, setSelectedColor] = useState<string>('');
    const [imageError, setImageError] = useState<boolean>(false);

    // Reset selected color to first option & preload all color images when modal opens for a motor
    useEffect(() => {
        if (!isOpen || !motorcycle) return;

        const firstColor = motorcycle.colors[0] ?? '';
        setSelectedColor(firstColor);
        setImageError(false);

        const urlsToPreload = new Set<string>();
        if (motorcycle.image) urlsToPreload.add(motorcycle.image);
        Object.values(motorcycle.colorImages).forEach((url) => {
            if (url) urlsToPreload.add(url);
        });

        urlsToPreload.forEach((url) => {
            const img = new Image();
            img.src = url;
        });
    }, [isOpen, motorcycle]);

    if (!isOpen || !motorcycle) return null;

    const activeImage =
        (selectedColor && motorcycle.colorImages[selectedColor]) || motorcycle.image;

    const handleSelectColor = (color: string) => {
        setSelectedColor(color);
        setImageError(false);
    };

    const waUrl = getWhatsAppUrl(
        `Halo Global Padjajaran Otomotif, saya tertarik ingin mengetahui informasi ketersediaan unit ${motorcycle.brand} ${motorcycle.name}${
            selectedColor ? ` (${selectedColor})` : ''
        }. Mohon bantu info proses pembeliannya.`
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
            <div onClick={onClose} className="fixed inset-0 bg-black/60" />

            <div className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto overscroll-contain rounded-lg border border-slate-200 bg-white text-[#0F172A] shadow-xl">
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
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                        {activeImage && !imageError ? (
                            <div className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-md border border-slate-200 bg-slate-50 p-3">
                                <img
                                    key={activeImage}
                                    src={activeImage}
                                    alt={`${motorcycle.name}${selectedColor ? ` - ${selectedColor}` : ''}`}
                                    onError={() => setImageError(true)}
                                    className="h-full w-full object-contain animate-in fade-in duration-200"
                                />
                            </div>
                        ) : (
                            <MotorcyclePlaceholder
                                brand={motorcycle.brand}
                                category={motorcycle.category}
                                isElectric={motorcycle.isElectric}
                                modelName={motorcycle.name}
                            />
                        )}

                        <div>
                            <h2 className="font-heading text-2xl font-extrabold text-[#0F172A]">
                                {motorcycle.name}
                            </h2>

                            <div className="mt-4 pt-4 border-t border-slate-100">
                                <span className="block text-xs font-semibold text-slate-500 mb-2">
                                    Warna Tersedia:
                                </span>
                                <div className="flex flex-wrap gap-2">
                                    {motorcycle.colors.map((color) => {
                                        const isActive = selectedColor === color;
                                        return (
                                            <button
                                                key={color}
                                                type="button"
                                                onClick={() => handleSelectColor(color)}
                                                aria-pressed={isActive}
                                                className={`rounded border px-3 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[#A31212]/40 ${
                                                    isActive
                                                        ? 'border-[#A31212] bg-[#A31212] text-white'
                                                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#A31212] hover:text-[#A31212]'
                                                }`}
                                            >
                                                {color}
                                            </button>
                                        );
                                    })}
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

                    <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2 border-t border-slate-100">
                        <button
                            onClick={onClose}
                            className="w-full sm:w-auto rounded border border-slate-300 px-5 py-2.5 text-xs font-bold text-[#0F172A] hover:bg-slate-50"
                        >
                            Tutup
                        </button>

                        <a
                            href={waUrl}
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
