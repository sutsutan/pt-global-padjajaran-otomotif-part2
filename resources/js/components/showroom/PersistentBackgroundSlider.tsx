import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

export interface BackgroundSlide {
    id: number;
    title: string;
    subtitle: string;
    location: string;
    imageUrl: string;
}

// 4 High-Resolution Motorcycle & Showroom Visuals
export const BACKGROUND_SLIDES: BackgroundSlide[] = [
    {
        id: 1,
        title: 'Showroom Resmi Multi-Brand Indonesia',
        subtitle: 'Koleksi Motor Konvensional & Listrik Terlengkap',
        location: 'Area Showroom Utama • Lantai 1',
        imageUrl: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=2000&q=85',
    },
    {
        id: 2,
        title: 'DNA Motorsport & Biker Culture',
        subtitle: 'Performa Mesin Presisi & Pengalaman Berkendara Sejati',
        location: 'Area Sport & Touring • Hall Otomotif',
        imageUrl: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=2000&q=85',
    },
    {
        id: 3,
        title: 'Solusi Mobilitas Listrik Cerdas',
        subtitle: 'Hemat, Hening, Bebas Emisi & Bergaransi Baterai',
        location: 'Stasiun Motor Listrik (EV) • Zona Hijau',
        imageUrl: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=2000&q=85',
    },
    {
        id: 4,
        title: 'Serah Terima Unit Cepat & Aman',
        subtitle: 'Pengiriman Towing Tertutup Langsung ke Rumah',
        location: 'Area Pengiriman VIP & Serah Terima Unit',
        imageUrl: 'https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=2000&q=85',
    },
];

export const PersistentBackgroundSlider: React.FC = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);

    useEffect(() => {
        if (!isPlaying) return;

        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % BACKGROUND_SLIDES.length);
        }, 8000);

        return () => clearInterval(interval);
    }, [isPlaying]);

    const handlePrev = () => {
        setCurrentSlide((prev) => (prev - 1 + BACKGROUND_SLIDES.length) % BACKGROUND_SLIDES.length);
    };

    const handleNext = () => {
        setCurrentSlide((prev) => (prev + 1) % BACKGROUND_SLIDES.length);
    };

    return (
        <>
            {/* ── Fixed Background: Slides + Overlay ── */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
                {/* Background Image Slides with Smooth Lightweight Crossfade */}
                {BACKGROUND_SLIDES.map((slide, index) => {
                    const isActive = index === currentSlide;
                    return (
                        <div
                            key={slide.id}
                            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                                isActive ? 'opacity-100' : 'opacity-0'
                            }`}
                        >
                            <div
                                className="h-full w-full bg-cover bg-center"
                                style={{
                                    backgroundImage: `url('${slide.imageUrl}')`,
                                }}
                            />
                        </div>
                    );
                })}

                {/* Dark Transparent Overlay in Navy */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/55 via-[#0F172A]/45 to-[#0F172A]/65" />
            </div>

            {/* ── HUD Pill: separate fixed layer, always on top (z-50) ── */}
            <div className="fixed bottom-5 left-6 z-50 hidden lg:flex items-center gap-3.5 rounded-full border border-white/20 bg-slate-900/70 px-4 py-2 text-white shadow-xl backdrop-blur-md select-none">
                <div className="flex items-center gap-1.5 font-sans text-xs font-bold text-red-400">
                    <span>0{currentSlide + 1}</span>
                    <span className="text-white/40 font-normal">/</span>
                    <span className="text-white/70 font-semibold">0{BACKGROUND_SLIDES.length}</span>
                </div>

                <div className="h-3 w-px bg-white/20" />

                <div className="flex flex-col">
                    <span className="text-xs font-bold text-white leading-tight">
                        {BACKGROUND_SLIDES[currentSlide].title}
                    </span>
                    <span className="text-[10px] text-slate-300">
                        {BACKGROUND_SLIDES[currentSlide].location}
                    </span>
                </div>

                <div className="h-3 w-px bg-white/20" />

                {/* Dots indicator */}
                <div className="flex items-center gap-1.5">
                    {BACKGROUND_SLIDES.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setCurrentSlide(idx)}
                            aria-label={`Lihat slide ${idx + 1}`}
                            className={`h-1.5 rounded-full transition-all duration-200 ${
                                idx === currentSlide
                                    ? 'w-5 bg-red-500 shadow-sm shadow-red-500/50'
                                    : 'w-1.5 bg-white/30 hover:bg-white/60'
                            }`}
                        />
                    ))}
                </div>

                <div className="h-3 w-px bg-white/20" />

                {/* Prev / Play-Pause / Next */}
                <div className="flex items-center gap-1 text-slate-300">
                    <button
                        onClick={handlePrev}
                        className="rounded-full p-1 hover:bg-white/10 hover:text-white transition-colors"
                        title="Sebelumnya"
                    >
                        <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="rounded-full p-1 hover:bg-white/10 hover:text-white transition-colors"
                        title={isPlaying ? 'Jeda' : 'Putar'}
                    >
                        {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                    </button>
                    <button
                        onClick={handleNext}
                        className="rounded-full p-1 hover:bg-white/10 hover:text-white transition-colors"
                        title="Berikutnya"
                    >
                        <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                </div>
            </div>
        </>
    );
};
