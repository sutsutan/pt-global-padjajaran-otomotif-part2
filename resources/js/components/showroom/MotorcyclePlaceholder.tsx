import React from 'react';
import { MotorcycleSilhouette } from './MotorcycleSilhouette';
import { Camera } from 'lucide-react';

interface MotorcyclePlaceholderProps {
    brand: string;
    category?: string;
    isElectric?: boolean;
    className?: string;
    modelName?: string;
}

export const MotorcyclePlaceholder: React.FC<MotorcyclePlaceholderProps> = ({
    brand,
    category = 'Sport',
    isElectric = false,
    className = '',
    modelName,
}) => {
    return (
        <div
            className={`group relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-slate-800/60 backdrop-blur-md transition-all duration-200 hover:border-red-500/50 hover:bg-slate-800/80 shadow-md ${className}`}
        >
            {/* Top Badge: Brand & Type (Frosted Glass Pill) */}
            <div className="absolute top-2.5 inset-x-3 flex items-center justify-between text-xs z-10">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900/70 backdrop-blur-sm px-2.5 py-0.5 text-[11px] font-bold text-white border border-white/15 shadow-sm">
                    <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                    <span>{brand}</span>
                </span>
                
                <span className="rounded-full bg-slate-900/70 backdrop-blur-sm px-2.5 py-0.5 text-[11px] font-semibold text-slate-300 border border-white/15">
                    {isElectric ? '⚡ EV Listrik' : category}
                </span>
            </div>

            {/* Centered Silhouette & Strict Required Placeholder Label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                <div className="mb-2 transition-transform duration-200 group-hover:scale-105">
                    <MotorcycleSilhouette
                        category={category}
                        isElectric={isElectric}
                        className="h-14 w-28 text-white/90 group-hover:text-red-400 transition-colors duration-200 drop-shadow-sm"
                    />
                </div>
                
                {/* STRICT REQUIRED LABEL: [ Foto Unit {Brand} - 16:10 ] */}
                <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-900/80 backdrop-blur-md px-3 py-1 shadow-sm transition-colors duration-200 group-hover:border-red-500/60 group-hover:bg-slate-900">
                    <Camera className="h-3.5 w-3.5 text-red-400" />
                    <p className="font-heading text-xs font-bold text-white group-hover:text-red-300">
                        [ Foto Unit {brand} - 16:10 ]
                    </p>
                </div>

                <p className="mt-1 text-[11px] text-slate-300 font-medium">
                    {modelName ? `${modelName} • ` : ''}Slot Visual Rasio 16:10
                </p>
            </div>

            {/* Bottom Subtle Status */}
            <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between text-[10px] text-slate-400 border-t border-white/10 pt-1.5 font-medium">
                <span>Rasio 16:10</span>
                <span>{isElectric ? 'Baterai Cas / Swappable' : 'Garansi Mesin Resmi'}</span>
            </div>
        </div>
    );
};
