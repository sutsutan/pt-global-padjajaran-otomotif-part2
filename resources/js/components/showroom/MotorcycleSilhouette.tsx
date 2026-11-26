import React from 'react';

interface MotorcycleSilhouetteProps {
    category?: string;
    className?: string;
    isElectric?: boolean;
}

export const MotorcycleSilhouette: React.FC<MotorcycleSilhouetteProps> = ({
    category = 'Sport',
    className = 'w-16 h-16 text-white',
    isElectric = false,
}) => {
    return (
        <svg
            viewBox="0 0 120 70"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            {/* Rear Wheel & Rim */}
            <circle cx="25" cy="48" r="16" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="25" cy="48" r="8" stroke="currentColor" strokeWidth="1.2" opacity="0.4" />
            <circle cx="25" cy="48" r="2.5" fill="currentColor" />

            {/* Front Wheel & Rim */}
            <circle cx="95" cy="48" r="16" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="95" cy="48" r="8" stroke="currentColor" strokeWidth="1.2" opacity="0.4" />
            <circle cx="95" cy="48" r="2.5" fill="currentColor" />

            {/* Swingarm */}
            <path d="M25 48 L52 46 L60 38" stroke="currentColor" strokeWidth="2" />
            <path d="M38 34 L52 46" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />

            {/* Main Frame & Spine */}
            <path d="M42 30 L58 30 L74 18 L88 20" stroke="currentColor" strokeWidth="2.5" />

            {/* Powertrain / EV Battery */}
            {isElectric ? (
                <>
                    <rect x="44" y="34" width="22" height="15" rx="3" stroke="currentColor" strokeWidth="2" fill="none" />
                    <path d="M56 37 L53 42 H57 L54 46" stroke="#EF4444" strokeWidth="2" fill="none" />
                </>
            ) : (
                <>
                    <path d="M48 35 L62 35 M46 39 L64 39 M45 43 L63 43 M47 47 L60 47" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
                    <path d="M52 47 L58 54 L32 54" stroke="currentColor" strokeWidth="2" />
                </>
            )}

            {/* Body Shapes */}
            {category === 'Cruiser' ? (
                <>
                    <path d="M40 32 C48 24, 62 25, 72 26" stroke="currentColor" strokeWidth="2.5" />
                    <path d="M72 26 L78 12 L73 10" stroke="currentColor" strokeWidth="2" />
                    <path d="M35 34 C30 36, 26 38, 20 44" stroke="currentColor" strokeWidth="2" />
                </>
            ) : category === 'Matic' ? (
                <>
                    <path d="M38 34 L50 36 L58 45 L76 30 L84 18" stroke="currentColor" strokeWidth="2.5" />
                    <path d="M84 18 L88 15" stroke="currentColor" strokeWidth="2" />
                    <path d="M28 36 C34 32, 45 34, 52 35" stroke="currentColor" strokeWidth="2" />
                </>
            ) : (
                <>
                    <path d="M36 32 C42 22, 58 20, 72 24 L82 22 L86 16" stroke="currentColor" strokeWidth="2.5" />
                    <path d="M84 18 L90 20 L82 32" stroke="currentColor" strokeWidth="2" />
                    <path d="M36 32 L26 28 L32 36" stroke="currentColor" strokeWidth="2" />
                </>
            )}

            {/* Front Fork */}
            <path d="M86 18 L95 48" stroke="currentColor" strokeWidth="2.5" />
        </svg>
    );
};
