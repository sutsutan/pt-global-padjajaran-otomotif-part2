import React, { useState, useEffect } from 'react';
import { BrandName, BRANDS, MOTORCYCLES, Motorcycle } from '@/data/motorcycle-data';
import { BACKGROUND_SLIDES } from './PersistentBackgroundSlider';
import { MotorcycleCard } from './MotorcycleCard';
import { ArrowRight, ShieldCheck, CreditCard, Wrench, Award } from 'lucide-react';

interface HomeSectionProps {
    onNavigateToProduct: (brandFilter?: BrandName | 'ALL', categoryFilter?: string) => void;
    onSelectMotorcycle: (motor: Motorcycle) => void;
    onOpenCreditCalc?: () => void;
}

export const HomeSection: React.FC<HomeSectionProps> = ({
    onNavigateToProduct,
    onSelectMotorcycle,
    onOpenCreditCalc,
}) => {
    const [selectedBrand, setSelectedBrand] = useState<BrandName | 'ALL'>('ALL');
    const [heroSlide, setHeroSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setHeroSlide((prev) => (prev + 1) % BACKGROUND_SLIDES.length);
        }, 8000);
        return () => clearInterval(timer);
    }, []);

    const brandFilterList: (BrandName | 'ALL')[] = [
        'ALL',
        'Yamaha',
        'Suzuki',
        'Honda',
        'Kawasaki',
        'WMoto',
        'SM Sport',
        'Yadea',
        'HTM',
    ];

    const filteredMiniUnits = MOTORCYCLES.filter((m) => {
        if (selectedBrand === 'ALL') return m.featured;
        return m.brand === selectedBrand;
    }).slice(0, 8);

    const advantages = [
        {
            icon: Award,
            title: 'Pilihan Multi-Brand Lengkap',
            desc: '8 brand ternama dalam satu showroom, dari motor sport hingga motor listrik.',
            highlight: '8 Brand Resmi Global',
        },
        {
            icon: ShieldCheck,
            title: 'Unit Resmi & Bergaransi',
            desc: 'Dokumen lengkap dan jaminan garansi resmi pabrikan terjamin keasliannya.',
            highlight: 'STNK & BPKB Terjamin Asli',
        },
        {
            icon: CreditCard,
            title: 'Kredit & Tunai Fleksibel',
            desc: 'Proses cepat, DP ringan, dan cicilan transparan tanpa biaya tersembunyi.',
            highlight: 'Rekanan Leasing Resmi OJK',
        },
        {
            icon: Wrench,
            title: 'Servis & Suku Cadang',
            desc: 'Dukungan bengkel resmi dan suku cadang asli untuk kenyamanan jangka panjang.',
            highlight: 'Mekanik Bersertifikat',
        },
    ];

    const activeSlide = BACKGROUND_SLIDES[heroSlide];

    return (
        <div className="w-full pb-16">
            {/* 1. HERO SECTION (Navy Backdrop + Selective Glass Blur) */}
            <section className="relative overflow-hidden bg-[#0F172A] text-white">
                <img
                    key={activeSlide.id}
                    src={activeSlide.imageUrl}
                    alt={activeSlide.title}
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-center opacity-40 transition-opacity duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/75 via-[#0F172A]/65 to-[#0F172A]/90" />

                <div className="relative z-10 mx-auto flex min-h-[540px] max-w-7xl flex-col justify-between px-4 py-12 sm:px-6 lg:px-8">
                    {/* Glass Top Pill */}
                    <div className="inline-flex items-center gap-2 self-start rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-md">
                        <span className="h-2 w-2 rounded-full bg-red-500" />
                        <span className="text-xs font-bold tracking-wide text-white">
                            Dealer Resmi 8 Brand Sepeda Motor Indonesia
                        </span>
                    </div>

                    {/* Headline & CTAs */}
                    <div className="my-auto max-w-3xl py-8">
                        <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
                            Temukan Motor Impianmu di Sini —{' '}
                            <span className="text-red-400">
                                Dari Harian Hingga Petualangan & Hobi
                            </span>
                        </h1>

                        <p className="mt-4 max-w-2xl text-sm sm:text-base text-slate-200 leading-relaxed">
                            Selamat datang di Global Padjajaran Otomotif. Kami menyediakan pilihan lengkap 8 merek motor
                            ternama dengan jaminan garansi pabrikan, unit ready stock, serta proses kredit yang cepat dan transparan.
                        </p>

                        <div className="mt-7 flex flex-wrap items-center gap-3">
                            <button
                                onClick={() => onNavigateToProduct('ALL', 'ALL')}
                                className="inline-flex items-center gap-2 rounded bg-[#A31212] px-6 py-3 font-heading text-sm font-bold text-white transition-colors hover:bg-[#850E0E]"
                            >
                                <span>Lihat Katalog Motor</span>
                                <ArrowRight className="h-4 w-4" />
                            </button>

                            {onOpenCreditCalc && (
                                <button
                                    onClick={onOpenCreditCalc}
                                    className="rounded border border-white/25 bg-white/10 px-5 py-3 font-heading text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                                >
                                    Simulasi Cicilan Kredit
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Bottom Trust Indicators (Glass Panel) */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 rounded-xl border border-white/15 bg-[#0F172A]/60 p-4 backdrop-blur-md">
                        <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#A31212] font-bold text-white text-sm">
                                8
                            </div>
                            <div>
                                <span className="text-[11px] text-slate-300 block">Brand Resmi</span>
                                <span className="font-heading text-xs sm:text-sm font-bold text-white">Jepang & Global</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 border border-white/15">
                                <ShieldCheck className="h-4 w-4 text-red-400" />
                            </div>
                            <div>
                                <span className="text-[11px] text-slate-300 block">Jaminan Mutu</span>
                                <span className="font-heading text-xs sm:text-sm font-bold text-white">100% Bergaransi</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 border border-white/15">
                                <Award className="h-4 w-4 text-red-400" />
                            </div>
                            <div>
                                <span className="text-[11px] text-slate-300 block">Pilihan Unit</span>
                                <span className="font-heading text-xs sm:text-sm font-bold text-white">Bensin & Listrik EV</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 border border-white/15">
                                <CreditCard className="h-4 w-4 text-red-400" />
                            </div>
                            <div>
                                <span className="text-[11px] text-slate-300 block">Pembayaran</span>
                                <span className="font-heading text-xs sm:text-sm font-bold text-white">Tunai & Kredit Mudah</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. BRAND STRIP (8 RESMI - Clean White Surface) */}
            <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
                <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-5">
                    <div className="mb-3.5 flex items-center justify-between text-xs font-bold tracking-wider text-slate-500 uppercase">
                        <span>Pilihan 8 Brand Resmi Terkemuka</span>
                        <span className="text-[#A31212]">100% Original & Bergaransi</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
                        {BRANDS.map((brand) => {
                            const isActive = selectedBrand === brand.name;
                            return (
                                <button
                                    key={brand.name}
                                    onClick={() => {
                                        setSelectedBrand(brand.name);
                                        document.getElementById('mini-preview-section')?.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                    className={`rounded-md border px-3 py-2.5 text-center transition-colors ${
                                        isActive
                                            ? 'border-[#A31212] bg-[#A31212] text-white'
                                            : 'border-slate-200 bg-white text-[#0F172A] hover:border-[#A31212]'
                                    }`}
                                >
                                    <span className="block font-heading text-xs sm:text-sm font-bold">{brand.name}</span>
                                    <span className={`mt-0.5 block text-[11px] ${isActive ? 'text-white/80' : 'text-slate-500'}`}>
                                        {brand.country}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 3. MINI PREVIEW MOTOR (KOLEKSI PILIHAN - Clean White) */}
            <section id="mini-preview-section" className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5 mb-7">
                    <div>
                        <span className="block text-xs font-bold text-[#A31212] uppercase tracking-wider mb-1">
                            Koleksi Unggulan Dealer
                        </span>
                        <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                            Koleksi Motor Pilihan
                        </h2>
                        <p className="text-sm text-slate-600 mt-1 max-w-md">
                            Model favorit pilihan konsumen yang siap dikirim ke rumah Anda.
                        </p>
                    </div>

                    {/* Brand Filter Pills */}
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
                        {brandFilterList.map((brand) => {
                            const isActive = selectedBrand === brand;
                            return (
                                <button
                                    key={brand}
                                    onClick={() => setSelectedBrand(brand)}
                                    className={`shrink-0 rounded px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                                        isActive
                                            ? 'bg-[#A31212] text-white'
                                            : 'bg-slate-100 text-[#0F172A] hover:bg-slate-200'
                                    }`}
                                >
                                    {brand}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {filteredMiniUnits.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {filteredMiniUnits.map((motor) => (
                            <MotorcycleCard
                                key={motor.id}
                                motor={motor}
                                onSelect={onSelectMotorcycle}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-10 text-center text-sm text-slate-500">
                        Tidak ada unit yang cocok untuk brand {selectedBrand}.
                    </div>
                )}

                <div className="mt-8 flex justify-center">
                    <button
                        onClick={() => onNavigateToProduct(selectedBrand, 'ALL')}
                        className="inline-flex items-center gap-2 rounded border border-slate-300 bg-white px-5 py-2.5 font-heading text-xs font-bold text-[#0F172A] hover:border-[#A31212] hover:text-[#A31212] transition-colors"
                    >
                        <span>Lihat Seluruh Katalog Motor ({MOTORCYCLES.length} Unit Tersedia)</span>
                        <ArrowRight className="h-4 w-4" />
                    </button>
                </div>
            </section>

            {/* 4. SECTION "WHY CHOOSE US" (Clean White & Navy) */}
            <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
                <div className="border-t border-slate-200 pt-10">
                    <div className="mb-7">
                        <span className="block text-xs font-bold text-[#A31212] uppercase tracking-wider mb-1">
                            Keunggulan Showroom Kami
                        </span>
                        <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                            Mengapa Memilih Global Padjajaran Otomotif?
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                        {advantages.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.title}
                                    className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 hover:border-[#A31212] transition-colors"
                                >
                                    <div>
                                        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#A31212] text-white">
                                            <Icon className="h-5 w-5" />
                                        </div>
                                        <h3 className="font-heading text-base font-bold text-[#0F172A]">
                                            {item.title}
                                        </h3>
                                        <p className="mt-2 text-xs leading-relaxed text-slate-600">
                                            {item.desc}
                                        </p>
                                    </div>
                                    <span className="mt-5 block text-[11px] font-bold text-[#A31212]">
                                        {item.highlight}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </div>
    );
};
