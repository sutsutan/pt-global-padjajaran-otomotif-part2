import React from 'react';
import { Motorcycle } from '@/data/motorcycle-data';
import { MotorcyclePlaceholder } from './MotorcyclePlaceholder';
import { ChevronRight } from 'lucide-react';

interface MotorcycleCardProps {
    motor: Motorcycle;
    onSelect: (motor: Motorcycle) => void;
    actionLabel?: string;
}

export const MotorcycleCard: React.FC<MotorcycleCardProps> = ({
    motor,
    onSelect,
    actionLabel = 'Lihat Detail',
}) => {
    return (
        <div className="group flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 transition-colors duration-150 hover:border-[#A31212]">
            <div>
                <MotorcyclePlaceholder
                    brand={motor.brand}
                    category={motor.category}
                    isElectric={motor.isElectric}
                    modelName={motor.name}
                    className="mb-3.5"
                />

                <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#A31212]">{motor.brand}</span>
                    <span className="text-slate-500">{motor.isElectric ? 'Listrik EV' : motor.category}</span>
                </div>

                <h3 className="mt-1 font-heading text-base font-bold text-[#0F172A] group-hover:text-[#A31212] transition-colors line-clamp-1">
                    {motor.name}
                </h3>

                <p className="mt-1 text-xs text-slate-500 line-clamp-1">
                    {motor.powertrain}
                </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <div>
                    <span className="block text-[11px] text-slate-500">Harga OTR</span>
                    <span className="font-heading text-sm font-extrabold text-[#0F172A]">
                        {motor.formattedPrice}
                    </span>
                </div>

                <button
                    onClick={() => onSelect(motor)}
                    className="inline-flex items-center gap-1 rounded bg-[#A31212] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#850E0E]"
                >
                    <span>{actionLabel}</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                </button>
            </div>
        </div>
    );
};
