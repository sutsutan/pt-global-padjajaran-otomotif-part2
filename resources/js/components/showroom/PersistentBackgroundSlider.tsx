import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

export interface BackgroundSlide {
    id: number;
    title: string;
    imageUrl: string;
}

export const BACKGROUND_SLIDES: BackgroundSlide[] = [
    {
        id: 1,
        title: 'Showroom Resmi Multi-Brand',
        imageUrl: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1280&q=75',
    },
    {
        id: 2,
        title: 'Sport & Touring Collection',
        imageUrl: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1280&q=75',
    },
    {
        id: 3,
        title: 'Mobilitas Listrik Masa Depan',
        imageUrl: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1280&q=75',
    },
    {
        id: 4,
        title: 'Pengiriman Unit Aman & Resmi',
        imageUrl: 'https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=1280&q=75',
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

    const activeSlide = BACKGROUND_SLIDES[currentSlide];

    return (
        <>
            {/* Fixed Background Layer — single active image + crisp Navy overlay */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#0B1120]">
                <img
                    key={activeSlide.id}
                    src={activeSlide.imageUrl}
                    alt={activeSlide.title}
                    decoding="async"
                    className="h-full w-full object-cover object-center opacity-50 transition-opacity duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120]/70 via-[#0B1120]/60 to-[#0B1120]/85" />
            </div>

            {/* Minimal Floating Slide Controls (Frosted Glass Pill) */}
            <div className="fixed bottom-4 left-4 z-40 hidden lg:flex items-center gap-3 rounded-full border border-white/15 bg-[#0F172A]/70 backdrop-blur-md px-3.5 py-1.5 text-white select-none">
                <span className="text-xs font-bold tabular-nums text-red-400">
                    0{currentSlide + 1}
                    <span className="text-white/40 font-normal"> / 0{BACKGROUND_SLIDES.length}</span>
                </span>

                <div className="flex items-center gap-1">
                    {BACKGROUND_SLIDES.map((slide, idx) => (
                        <button
                            key={slide.id}
                            onClick={() => setCurrentSlide(idx)}
                            aria-label={`Slide ${idx + 1}`}
                            className={`h-1.5 rounded-full transition-all duration-150 ${
                                idx === currentSlide
                                    ? 'w-4 bg-red-500'
                                    : 'w-1.5 bg-white/25 hover:bg-white/50'
                            }`}
                        />
                    ))}
                </div>

                <div className="flex items-center gap-0.5 text-slate-300 border-l border-white/10 pl-2">
                    <button
                        onClick={handlePrev}
                        className="rounded-full p-1 hover:bg-white/10 hover:text-white"
                        title="Sebelumnya"
                    >
                        <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="rounded-full p-1 hover:bg-white/10 hover:text-white"
                        title={isPlaying ? 'Jeda' : 'Putar'}
                    >
                        {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                    </button>
                    <button
                        onClick={handleNext}
                        className="rounded-full p-1 hover:bg-white/10 hover:text-white"
                        title="Berikutnya"
                    >
                        <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                </div>
            </div>
        </>
    );
};
