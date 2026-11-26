import React, { useState } from 'react';
import { BrandName, BRANDS, MOTORCYCLES, Motorcycle } from '@/data/motorcycle-data';
import { MotorcyclePlaceholder } from './MotorcyclePlaceholder';
import { ArrowRight, ChevronRight, Sparkles, ShieldCheck, CreditCard, Wrench, CheckCircle2 } from 'lucide-react';

interface HomeSectionProps {
    onNavigateToProduct: (brandFilter?: BrandName | 'ALL') => void;
    onSelectMotorcycle: (motor: Motorcycle) => void;
    onOpenCreditCalc?: () => void;
}

export const HomeSection: React.FC<HomeSectionProps> = ({
    onNavigateToProduct,
    onSelectMotorcycle,
    onOpenCreditCalc,
}) => {
    // 8 Brands Filter for Mini Preview Section
    const [selectedBrand, setSelectedBrand] = useState<BrandName | 'ALL'>('ALL');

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

    // Filter logic for Mini Preview
    const filteredMiniUnits = MOTORCYCLES.filter((m) => {
        if (selectedBrand === 'ALL') {
            return m.featured;
        }
        return m.brand === selectedBrand;
    }).slice(0, 8);

    return (
        <div className="relative z-10 w-full space-y-16 pb-20">
            
            {/* =========================================================
                1. HERO SECTION (Frosted Glass & Vibrant Contrast)
            ========================================================= */}
            <section className="relative mx-auto flex min-h-[75vh] max-w-7xl flex-col justify-between px-4 pt-10 pb-6 sm:px-6 lg:px-8">
                
                {/* Welcoming Top Tag (Frosted Glass Pill) */}
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-900/45 px-4 py-1.5 backdrop-blur-md self-start text-white shadow-lg">
                    <span className="flex h-2.5 w-2.5 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-xs font-bold tracking-wide">
                        Dealer Resmi 8 Brand Sepeda Motor Indonesia
                    </span>
                </div>

                {/* Center Content: Headline & Sub-headline */}
                <div className="my-auto max-w-3xl py-10">
                    <h1 className="font-heading text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.12] drop-shadow-lg">
                        Temukan Motor Impianmu di Sini — <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-rose-300 to-white">
                            Dari Harian Hingga Petualangan & Hobi
                        </span>
                    </h1>

                    <p className="mt-5 max-w-2xl text-base sm:text-lg text-slate-200 font-medium leading-relaxed drop-shadow-md">
                        Selamat datang di Global Padjajaran Otomotif. Kami menyediakan pilihan lengkap 8 merek motor 
                        ternama dunia dengan jaminan garansi pabrikan, unit ready stock, serta proses kredit yang cepat dan transparan.
                    </p>

                    {/* Action CTAs: Merah Racing & Frosted Glass */}
                    <div className="mt-8 flex flex-wrap items-center gap-4">
                        <button
                            onClick={() => onNavigateToProduct('ALL')}
                            className="group flex items-center gap-2.5 rounded-xl bg-red-600 px-7 py-3.5 font-heading text-sm font-extrabold text-white shadow-lg shadow-red-600/40 transition-all duration-200 hover:bg-red-700 active:scale-95 border border-red-500/50"
                        >
                            <span>Lihat Katalog Motor</span>
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </button>

                        {onOpenCreditCalc && (
                            <button
                                onClick={onOpenCreditCalc}
                                className="flex items-center gap-2 rounded-xl border border-white/25 bg-slate-900/45 px-6 py-3.5 font-heading text-sm font-bold text-white backdrop-blur-md transition-all duration-200 hover:bg-slate-900/70 hover:border-white/40 shadow-lg"
                            >
                                <span>Simulasi Cicilan Kredit</span>
                            </button>
                        )}
                    </div>
                </div>

                {/* Bottom Trust Indicators (Frosted Glass Panel with 1px border) */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 rounded-2xl border border-white/18 bg-slate-900/45 p-4 text-white shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] backdrop-blur-md">
                    <div className="flex items-center gap-3 border-r border-white/10 pr-2">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-500/20 text-red-400 font-extrabold text-base border border-red-500/30">
                            8
                        </div>
                        <div>
                            <span className="text-[11px] text-slate-300 font-medium block">Brand Resmi</span>
                            <span className="font-heading text-sm font-bold text-white">Jepang & Global</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 border-r border-white/10 pr-2">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white border border-white/15">
                            <CheckCircle2 className="h-5 w-5 text-red-400" />
                        </div>
                        <div>
                            <span className="text-[11px] text-slate-300 font-medium block">Jaminan Mutu</span>
                            <span className="font-heading text-sm font-bold text-white">100% Bergaransi</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 border-r border-white/10 pr-2">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-500/20 text-red-400 border border-red-500/30">
                            <Sparkles className="h-5 w-5" />
                        </div>
                        <div>
                            <span className="text-[11px] text-slate-300 font-medium block">Pilihan Unit</span>
                            <span className="font-heading text-sm font-bold text-white">Bensin & Listrik EV</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white border border-white/15">
                            <CreditCard className="h-5 w-5 text-red-400" />
                        </div>
                        <div>
                            <span className="text-[11px] text-slate-300 font-medium block">Pembayaran</span>
                            <span className="font-heading text-sm font-bold text-white">Tunai & Kredit Mudah</span>
                        </div>
                    </div>
                </div>

            </section>


            {/* =========================================================
                2. BRAND STRIP (8 RESMI)
                Yamaha, Suzuki, Honda, Kawasaki, WMoto, SM Sport, Yadea, HTM
            ========================================================= */}
            <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="rounded-2xl border border-white/18 bg-slate-900/45 p-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] backdrop-blur-md">
                    <div className="mb-4 flex items-center justify-between text-xs font-bold tracking-wider text-slate-300 uppercase">
                        <span>Pilihan 8 Brand Resmi Terkemuka</span>
                        <span className="text-red-400 font-extrabold">100% Original & Bergaransi</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
                        {BRANDS.map((brand) => (
                            <button
                                key={brand.name}
                                onClick={() => {
                                    setSelectedBrand(brand.name);
                                    const previewEl = document.getElementById('mini-preview-section');
                                    if (previewEl) previewEl.scrollIntoView({ behavior: 'smooth' });
                                }}
                                className={`group flex flex-col items-center justify-center rounded-xl p-3.5 text-center transition-all duration-200 backdrop-blur-sm ${
                                    selectedBrand === brand.name
                                        ? 'border border-red-500 bg-red-600/30 text-white shadow-md shadow-red-500/20'
                                        : 'border border-white/10 bg-white/5 text-slate-200 hover:border-red-400/50 hover:bg-white/10'
                                }`}
                            >
                                <span className="font-heading text-sm font-extrabold group-hover:text-red-300 transition-colors">
                                    {brand.name}
                                </span>
                                <span className="mt-1 text-[11px] text-slate-400 font-medium">
                                    {brand.country}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            </section>


            {/* =========================================================
                3. MINI PREVIEW MOTOR (FEATURED UNITS)
                - Header: Judul di kiri, Filter Brand di pojok kanan atas (Frosted Glass Pill Buttons)
                - Filter State: Aktif = Merah, Tidak Aktif = Glass Transparan
                - Card Layout Motor: Frosted Glass card, 16:10 placeholder gelap transparan, nama motor putih, specs abu-abu metalik, harga, tombol detail merah
            ========================================================= */}
            <section id="mini-preview-section" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="rounded-3xl border border-white/18 bg-slate-900/45 p-6 sm:p-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] backdrop-blur-md">
                    
                    {/* Header Section: Title on Left, Filter on Right */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6 mb-8">
                        <div>
                            <span className="inline-block text-xs font-bold text-red-400 uppercase tracking-wider mb-1">
                                Koleksi Unggulan Dealer
                            </span>
                            <h2 className="font-heading text-3xl font-extrabold text-white">
                                Koleksi Motor Pilihan
                            </h2>
                            <p className="text-sm text-slate-300 mt-1 max-w-md">
                                Model-model favorit pilihan konsumen yang siap meluncur ke garasi rumah Anda.
                            </p>
                        </div>

                        {/* Filter Brand Tabs in Top Right Corner (Glass Buttons) */}
                        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
                            {brandFilterList.map((brand) => {
                                const isActive = selectedBrand === brand;
                                return (
                                    <button
                                        key={brand}
                                        onClick={() => setSelectedBrand(brand)}
                                        className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition-all duration-200 backdrop-blur-sm ${
                                            isActive
                                                ? 'bg-red-600 text-white shadow-md shadow-red-600/40 border border-red-500'
                                                : 'border border-white/15 bg-white/10 text-slate-200 hover:bg-white/20 hover:text-white hover:border-white/30'
                                        }`}
                                    >
                                        {brand}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* 4-Column Motorcycle Cards Grid (Frosted Glass Cards) */}
                    {filteredMiniUnits.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {filteredMiniUnits.map((motor) => (
                                <div
                                    key={motor.id}
                                    className="group flex flex-col justify-between rounded-2xl border border-white/15 bg-slate-900/50 backdrop-blur-md p-4 transition-all duration-200 hover:border-red-500/50 hover:bg-slate-900/70 hover:shadow-xl hover:-translate-y-1 shadow-lg"
                                >
                                    <div>
                                        {/* 16:10 Dark Transparent Placeholder Box */}
                                        <MotorcyclePlaceholder
                                            brand={motor.brand}
                                            category={motor.category}
                                            isElectric={motor.isElectric}
                                            modelName={motor.name}
                                            className="mb-4"
                                        />

                                        {/* Brand & Category Pill */}
                                        <div className="flex items-center justify-between gap-2 mb-2">
                                            <span className="rounded-md bg-red-500/20 border border-red-500/30 px-2 py-0.5 text-xs font-bold text-red-300">
                                                {motor.brand}
                                            </span>
                                            <span className="text-xs font-semibold text-slate-300">
                                                {motor.category}
                                            </span>
                                        </div>

                                        {/* Model Name in Clean White (#FFFFFF) */}
                                        <h3 className="font-heading text-base font-extrabold text-white group-hover:text-red-400 transition-colors line-clamp-1">
                                            {motor.name}
                                        </h3>

                                        {/* Brief Specs in Metallic Gray (#94A3B8) */}
                                        <p className="text-xs text-slate-400 mt-1 line-clamp-1 font-medium">
                                            {motor.powertrain}
                                        </p>
                                    </div>

                                    <div className="mt-5 pt-3 border-t border-white/10">
                                        <div className="flex items-baseline justify-between mb-3">
                                            <span className="text-xs text-slate-400 font-medium">Harga OTR</span>
                                            <span className="font-heading text-base font-extrabold text-white">
                                                {motor.formattedPrice}
                                            </span>
                                        </div>

                                        <button
                                            onClick={() => onSelectMotorcycle(motor)}
                                            className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-red-600 py-2.5 text-xs font-bold text-white transition-all duration-200 hover:bg-red-700 hover:shadow-md active:scale-95 border border-red-500/40"
                                        >
                                            <span>Lihat Detail Unit</span>
                                            <ChevronRight className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-12 text-center">
                            <p className="text-sm font-semibold text-slate-300">
                                Tidak ada unit yang cocok untuk brand {selectedBrand}.
                            </p>
                        </div>
                    )}

                    {/* View Full Catalog Link */}
                    <div className="mt-8 flex justify-center">
                        <button
                            onClick={() => onNavigateToProduct(selectedBrand)}
                            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3 font-heading text-xs font-bold text-white shadow-md hover:border-red-500/50 hover:bg-white/20 transition-all duration-200 backdrop-blur-md"
                        >
                            <span>Lihat Seluruh Katalog Motor ({MOTORCYCLES.length} Unit Tersedia)</span>
                            <ArrowRight className="h-4 w-4" />
                        </button>
                    </div>

                </div>
            </section>


            {/* =========================================================
                4. SECTION "WHY CHOOSE US"
                - Grid of Frosted Glass Cards with Red & White Accents
                - 4 poin utama keunggulan
            ========================================================= */}
            <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="rounded-3xl border border-white/18 bg-slate-900/45 p-8 sm:p-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] backdrop-blur-md">
                    
                    {/* Header */}
                    <div className="max-w-2xl mb-8">
                        <span className="text-xs font-bold text-red-400 uppercase tracking-wider block mb-1">
                            Keunggulan Showroom Kami
                        </span>
                        <h2 className="font-heading text-3xl font-extrabold text-white">
                            Mengapa Memilih Global Padjajaran Otomotif?
                        </h2>
                        <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                            Kami berkomitmen memberikan kenyamanan, kemudahan transaksi, dan rasa aman bagi setiap pemilik sepeda motor.
                        </p>
                    </div>

                    {/* 4 Clean Columns Grid of Frosted Glass Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        
                        {/* 1. Pilihan Multi-Brand Lengkap */}
                        <div className="rounded-2xl border border-white/15 bg-slate-900/50 backdrop-blur-md p-6 shadow-md flex flex-col justify-between hover:border-red-500/40 transition-all duration-200">
                            <div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-600 text-white shadow-lg shadow-red-600/30 mb-4 border border-red-500/40">
                                    <Sparkles className="h-6 w-6" />
                                </div>
                                <h3 className="font-heading text-base font-extrabold text-white">
                                    Pilihan Multi-Brand Lengkap
                                </h3>
                                <p className="mt-2 text-xs leading-relaxed text-slate-300 font-medium">
                                    8 brand ternama dalam satu showroom, dari motor sport hingga motor listrik masa depan.
                                </p>
                            </div>
                            <span className="mt-6 text-[11px] font-bold text-red-400 block">
                                8 Brand Resmi Global
                            </span>
                        </div>

                        {/* 2. Unit Resmi & Bergaransi */}
                        <div className="rounded-2xl border border-white/15 bg-slate-900/50 backdrop-blur-md p-6 shadow-md flex flex-col justify-between hover:border-red-500/40 transition-all duration-200">
                            <div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white shadow-md mb-4 border border-white/20">
                                    <ShieldCheck className="h-6 w-6 text-red-400" />
                                </div>
                                <h3 className="font-heading text-base font-extrabold text-white">
                                    Unit Resmi & Bergaransi
                                </h3>
                                <p className="mt-2 text-xs leading-relaxed text-slate-300 font-medium">
                                    Surat lengkap dan jaminan garansi pabrikan terjamin keasliannya 100%.
                                </p>
                            </div>
                            <span className="mt-6 text-[11px] font-bold text-slate-200 block">
                                STNK & BPKB Terjamin Asli
                            </span>
                        </div>

                        {/* 3. Kredit & Tunai Fleksibel */}
                        <div className="rounded-2xl border border-white/15 bg-slate-900/50 backdrop-blur-md p-6 shadow-md flex flex-col justify-between hover:border-red-500/40 transition-all duration-200">
                            <div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-600 text-white shadow-lg shadow-red-600/30 mb-4 border border-red-500/40">
                                    <CreditCard className="h-6 w-6" />
                                </div>
                                <h3 className="font-heading text-base font-extrabold text-white">
                                    Kredit & Tunai Fleksibel
                                </h3>
                                <p className="mt-2 text-xs leading-relaxed text-slate-300 font-medium">
                                    Proses cepat, DP ringan, dan cicilan transparan tanpa biaya tersembunyi.
                                </p>
                            </div>
                            <span className="mt-6 text-[11px] font-bold text-red-400 block">
                                Bekerja Sama dengan Bank & Leasing OJK
                            </span>
                        </div>

                        {/* 4. Servis & Sparepart Terjamin */}
                        <div className="rounded-2xl border border-white/15 bg-slate-900/50 backdrop-blur-md p-6 shadow-md flex flex-col justify-between hover:border-red-500/40 transition-all duration-200">
                            <div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white shadow-md mb-4 border border-white/20">
                                    <Wrench className="h-6 w-6 text-red-400" />
                                </div>
                                <h3 className="font-heading text-base font-extrabold text-white">
                                    Servis & Sparepart Terjamin
                                </h3>
                                <p className="mt-2 text-xs leading-relaxed text-slate-300 font-medium">
                                    Dukungan bengkel resmi dan suku cadang asli untuk ketenangan berkendara jangka panjang.
                                </p>
                            </div>
                            <span className="mt-6 text-[11px] font-bold text-slate-200 block">
                                Bengkel Purna Jual & Mekanik Bersertifikat
                            </span>
                        </div>

                    </div>
                </div>
            </section>

        </div>
    );
};
