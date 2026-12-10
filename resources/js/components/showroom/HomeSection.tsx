import React, { useState, useEffect } from 'react';
import { BrandName, BRANDS, MOTORCYCLES, Motorcycle } from '@/data/motorcycle-data';
import { BACKGROUND_SLIDES } from './PersistentBackgroundSlider';
import { MotorcycleCard } from './MotorcycleCard';
import { getWhatsAppUrl, WHATSAPP_DEFAULT_MESSAGE } from '@/config/contact';
import { ArrowRight, ShieldCheck, CreditCard, Award, Plus, Minus } from 'lucide-react';

interface HomeSectionProps {
    onNavigateToProduct: (brandFilter?: BrandName | 'ALL', categoryFilter?: string) => void;
    onSelectMotorcycle: (motor: Motorcycle) => void;
}

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.375-5.156-4.578-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375h.594c.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.453.297.141.469.125.641-.078.172-.203.734-.859.938-1.156.203-.297.391-.25.656-.156.266.094 1.703.813 2 .953.297.141.484.219.563.344.078.125.078.734-.172 1.438z" />
    </svg>
);

export const HomeSection: React.FC<HomeSectionProps> = ({
    onNavigateToProduct,
    onSelectMotorcycle,
}) => {
    const [heroSlide, setHeroSlide] = useState(0);
    const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
    const [logoErrors, setLogoErrors] = useState<Record<string, boolean>>({});

    useEffect(() => {
        const timer = setInterval(() => {
            setHeroSlide((prev) => (prev + 1) % BACKGROUND_SLIDES.length);
        }, 8000);
        return () => clearInterval(timer);
    }, []);

    // Exactly 4 featured motorcycles in 1 row (NMAX Turbo, XSR 155, V-Strom 250SX, CBR250RR SP)
    const featuredUnits = MOTORCYCLES.filter((m) => m.featured).slice(0, 4);

    const whyChooseUsItems = [
        {
            title: 'Pilihan Multi-Brand Lengkap',
            desc: 'Tersedia 8 brand otomotif ternama dunia dalam satu atap showroom, mulai dari motor matic harian, sport performa tinggi, cruiser klasik, hingga motor listrik ramah lingkungan.',
            highlight: '8 Brand Resmi Global',
            photoLabel: '[Foto Showroom]',
        },
        {
            title: 'Unit Resmi & Bergaransi',
            desc: 'Seluruh sepeda motor yang kami pasarkan adalah unit baru resmi pabrikan dengan pemeriksaan kualitas 45 titik dan jaminan keaslian dokumen kendaraan.',
            highlight: 'STNK & BPKB Terjamin Asli',
            photoLabel: '[Foto Showroom]',
        },
        {
            title: 'Kredit & Tunai Fleksibel',
            desc: 'Proses pengajuan pembelian tunai maupun pembiayaan kredit dirancang cepat, mudah, dan transparan melalui mitra perbankan serta leasing terpercaya.',
            highlight: 'Rekanan Leasing Resmi OJK',
            photoLabel: '[Foto Showroom]',
        },
        {
            title: 'Servis & Suku Cadang',
            desc: 'Dukungan penuh bengkel resmi multi-brand dilengkapi peralatan diagnostik modern dan ketersediaan suku cadang asli demi ketenangan berkendara jangka panjang.',
            highlight: 'Mekanik Bersertifikat',
            photoLabel: '[Foto Showroom]',
        },
    ];

    const faqItems = [
        {
            question: 'Apakah semua motor bergaransi resmi?',
            answer: 'Ya, seluruh unit yang tersedia di Global Padjajaran Otomotif merupakan unit resmi dari masing-masing pabrikan dan dilindungi garansi resmi mesin, rangka, maupun baterai untuk kendaraan listrik.',
        },
        {
            question: 'Brand apa saja yang tersedia di showroom?',
            answer: 'Kami menyediakan 7 brand resmi terkemuka: Yamaha, Suzuki, Honda, Kawasaki, WMoto, SM Sport, dan Yadea yang mencakup lini konvensional maupun listrik (EV).',
        },
        {
            question: 'Apakah bisa beli secara tunai maupun kredit?',
            answer: 'Tentu. Kami melayani pembelian secara tunai maupun pembiayaan kredit melalui rekanan bank dan perusahaan leasing resmi terdaftar OJK dengan proses yang cepat dan transparan.',
        },
        {
            question: 'Bagaimana cara memesan atau bertanya soal unit?',
            answer: 'Anda dapat langsung menghubungi tim sales kami melalui tombol WhatsApp yang tersedia di halaman ini untuk konsultasi ketersediaan unit, varian warna, maupun jadwal kunjungan showroom.',
        },
        {
            question: 'Apakah unit ready stock dan bisa test ride?',
            answer: 'Sebagian besar unit favorit tersedia ready stock di showroom kami. Anda juga dapat menjadwalkan sesi uji coba (test ride) di lintasan khusus showroom melalui tim sales kami.',
        },
        {
            question: 'Apakah dokumen STNK dan BPKB dijamin asli?',
            answer: 'Ya, 100% dokumen kendaraan seperti faktur resmi, STNK, dan BPKB diurus melalui jalur resmi dan dijamin keaslian serta keabsahannya.',
        },
        {
            question: 'Apakah melayani pengiriman ke luar kota atau ekspor?',
            answer: 'Ya, kami melayani pengiriman aman menggunakan armada towing tertutup ke berbagai wilayah di Indonesia serta layanan ekspor unit sesuai ketentuan yang berlaku.',
        },
    ];

    const activeSlide = BACKGROUND_SLIDES[heroSlide];
    const whatsappUrl = getWhatsAppUrl(WHATSAPP_DEFAULT_MESSAGE);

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
                            Exportir Resmi 8 Brand Sepeda Motor Indonesia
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
                            ternama dengan jaminan garansi pabrikan, unit ready stock, serta proses pemesanan yang cepat dan transparan.
                        </p>

                        {/* CTAs: [WhatsApp] di KIRI, [Lihat Katalog Motor ->] di KANAN */}
                        <div className="mt-7 flex flex-wrap items-center gap-3">
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded border border-white/25 bg-white/10 px-5 py-3 font-heading text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                            >
                                <WhatsAppIcon className="h-4 w-4 text-emerald-400" />
                                <span>WhatsApp</span>
                            </a>

                            <button
                                onClick={() => onNavigateToProduct('ALL', 'ALL')}
                                className="inline-flex items-center gap-2 rounded bg-[#A31212] px-6 py-3 font-heading text-sm font-bold text-white transition-colors hover:bg-[#850E0E]"
                            >
                                <span>Lihat Katalog Motor</span>
                                <ArrowRight className="h-4 w-4" />
                            </button>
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

            {/* 2. BRAND STRIP (LOGO BRAND RESMI) */}
            <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
                <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-5">
                    <div className="mb-3.5 flex items-center justify-between text-xs font-bold tracking-wider text-slate-500 uppercase">
                        <span>Pilihan {BRANDS.length} Brand Resmi Terkemuka</span>
                        <span className="text-[#A31212]">100% Original & Bergaransi</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                        {BRANDS.map((brand) => {
                            const hasError = Boolean(logoErrors[brand.name]);
                            return (
                                <button
                                    key={brand.name}
                                    onClick={() => onNavigateToProduct(brand.name, 'ALL')}
                                    aria-label={`Lihat unit ${brand.name}`}
                                    className="flex h-20 items-center justify-center rounded-md border border-slate-200 bg-white px-4 py-3 text-center text-[#0F172A] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#A31212] hover:shadow-xs"
                                >
                                    {!hasError ? (
                                        <img
                                            src={brand.logoUrl}
                                            alt={`Logo ${brand.name}`}
                                            loading="lazy"
                                            onError={() =>
                                                setLogoErrors((prev) => ({
                                                    ...prev,
                                                    [brand.name]: true,
                                                }))
                                            }
                                            className="h-11 w-full object-contain"
                                        />
                                    ) : (
                                        <span className="font-heading text-sm font-bold text-[#0F172A]">
                                            {brand.name}
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 3. MINI PREVIEW MOTOR (4 UNGGULAN SAJA, TANPA FILTER BRAND) */}
            <section id="mini-preview-section" className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
                <div className="border-b border-slate-200 pb-5 mb-7">
                    <span className="block text-xs font-bold text-[#A31212] uppercase tracking-wider mb-1">
                        Koleksi Unggulan Exportir
                    </span>
                    <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                        Koleksi Motor Pilihan
                    </h2>
                    <p className="text-sm text-slate-600 mt-1 max-w-xl">
                        Empat model unggulan pilihan konsumen yang siap dikirim ke rumah Anda.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {featuredUnits.map((motor) => (
                        <MotorcycleCard
                            key={motor.id}
                            motor={motor}
                            onSelect={onSelectMotorcycle}
                        />
                    ))}
                </div>

                <div className="mt-8 flex justify-center">
                    <button
                        onClick={() => onNavigateToProduct('ALL', 'ALL')}
                        className="inline-flex items-center gap-2 rounded border border-slate-300 bg-white px-5 py-2.5 font-heading text-xs font-bold text-[#0F172A] hover:border-[#A31212] hover:text-[#A31212] transition-colors"
                    >
                        <span>Lihat Seluruh Katalog Motor ({MOTORCYCLES.length} Unit Tersedia)</span>
                        <ArrowRight className="h-4 w-4" />
                    </button>
                </div>
            </section>

            {/* 4. SECTION "WHY CHOOSE US" (ZIG-ZAG VERTICAL LAYOUT) */}
            <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
                <div className="border-t border-slate-200 pt-12">
                    {/* Centered Title & Subtitle */}
                    <div className="mx-auto max-w-2xl text-center mb-12">
                        <span className="block text-xs font-bold text-[#A31212] uppercase tracking-wider mb-1.5">
                            Keunggulan Showroom Kami
                        </span>
                        <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                            Mengapa Memilih Global Padjajaran Otomotif?
                        </h2>
                        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                            Komitmen kami menghadirkan unit berkualitas resmi, proses transaksi transparan, serta dukungan purna jual terpercaya.
                        </p>
                    </div>

                    {/* Zig-Zag Rows */}
                    <div className="space-y-12 lg:space-y-16">
                        {whyChooseUsItems.map((item, idx) => {
                            const isEven = idx % 2 === 1;
                            return (
                                <div
                                    key={item.title}
                                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                                >
                                    {/* Placeholder Photo (4:3) — Always on top on mobile; alternates left/right on desktop */}
                                    <div
                                        className={`lg:col-span-6 order-1 ${
                                            isEven ? 'lg:order-2' : 'lg:order-1'
                                        }`}
                                    >
                                        {/* TODO: Ganti placeholder ini dengan foto showroom asli (<img src="..." alt={item.title} className="aspect-[4/3] w-full rounded-xl object-cover" />) */}
                                        <div className="flex aspect-[4/3] w-full items-center justify-center rounded-xl border border-slate-200 bg-gradient-to-br from-[#0F172A] to-[#1E293B] p-6 text-center">
                                            <span className="font-heading text-sm font-bold text-white/80">
                                                {item.photoLabel}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Text Column */}
                                    <div
                                        className={`lg:col-span-6 order-2 space-y-3 ${
                                            isEven ? 'lg:order-1' : 'lg:order-2'
                                        }`}
                                    >
                                        <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                                            {item.desc}
                                        </p>
                                        <div className="pt-1">
                                            <span className="inline-block rounded bg-red-50 border border-red-200 px-3 py-1 text-xs font-bold text-[#A31212]">
                                                {item.highlight}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 5. SECTION FAQ / TANYA JAWAB */}
            <section id="faq-section" className="mx-auto max-w-4xl px-4 pt-16 sm:px-6 lg:px-8">
                <div className="border-t border-slate-200 pt-12">
                    <div className="text-center mb-8">
                        <span className="block text-xs font-bold text-[#A31212] uppercase tracking-wider mb-1">
                            FAQ
                        </span>
                        <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                            Pertanyaan yang Sering Diajukan
                        </h2>
                    </div>

                    <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
                        {faqItems.map((faq, idx) => {
                            const isOpen = openFaqIndex === idx;
                            return (
                                <div key={faq.question} className="px-5 py-4">
                                    <button
                                        type="button"
                                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                                        aria-expanded={isOpen}
                                        className="flex w-full items-center justify-between gap-4 text-left"
                                    >
                                        <span className="font-heading text-sm sm:text-base font-bold text-[#0F172A]">
                                            {faq.question}
                                        </span>
                                        <span className="shrink-0 rounded border border-slate-200 p-1 text-[#A31212]">
                                            {isOpen ? (
                                                <Minus className="h-4 w-4" />
                                            ) : (
                                                <Plus className="h-4 w-4" />
                                            )}
                                        </span>
                                    </button>

                                    <div
                                        className={`grid transition-all duration-200 ease-out ${
                                            isOpen ? 'grid-rows-[1fr] opacity-100 mt-2.5' : 'grid-rows-[0fr] opacity-0'
                                        }`}
                                    >
                                        <div className="overflow-hidden">
                                            <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* FAQ Bottom CTA */}
                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-5 text-center sm:text-left">
                        <p className="text-sm font-semibold text-[#0F172A]">
                            Masih ada pertanyaan? Hubungi kami via WhatsApp
                        </p>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded bg-[#A31212] px-4 py-2 text-xs font-bold text-white hover:bg-[#850E0E] transition-colors"
                        >
                            <WhatsAppIcon className="h-4 w-4" />
                            <span>Chat WhatsApp</span>
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};
