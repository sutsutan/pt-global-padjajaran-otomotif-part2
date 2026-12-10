import React, { useState } from 'react';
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
    const [imageError, setImageError] = useState(false);

    return (
        <div className="group flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 transition-colors duration-150 hover:border-[#A31212]">
            <div>
                {motor.image && !imageError ? (
                    <div className="mb-3.5 flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-md border border-slate-200 bg-slate-50 p-2">
                        <img
                            src={motor.image}
                            alt={motor.name}
                            loading="lazy"
                            onError={() => setImageError(true)}
                            className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
                        />
                    </div>
                ) : (
                    <MotorcyclePlaceholder
                        brand={motor.brand}
                        category={motor.category}
                        isElectric={motor.isElectric}
                        modelName={motor.name}
                        className="mb-3.5"
                    />
                )}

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

            <div className="mt-4 pt-3 border-t border-slate-100">
                <button
                    onClick={() => onSelect(motor)}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded bg-[#A31212] px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#850E0E]"
                >
                    <span>{actionLabel}</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                </button>
            </div>
        </div>
    );
};
