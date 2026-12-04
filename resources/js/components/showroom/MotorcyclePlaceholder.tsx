import React from 'react';
import { MotorcycleSilhouette } from './MotorcycleSilhouette';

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
            className={`relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden rounded-md border border-slate-200 bg-slate-50 p-4 text-center ${className}`}
        >
            <MotorcycleSilhouette
                category={category}
                isElectric={isElectric}
                className="mb-2 h-12 w-24 text-[#0F172A]"
            />

            <p className="font-heading text-xs font-bold text-[#0F172A]">
                [ Foto Unit {brand} - 16:10 ]
            </p>

            {modelName && (
                <p className="mt-0.5 text-[11px] text-slate-500 line-clamp-1">
                    {modelName}
                </p>
            )}
        </div>
    );
};
