import React, { useState, useMemo } from 'react';
import { BrandName, MOTORCYCLES, Motorcycle } from '@/data/motorcycle-data';
import { MotorcyclePlaceholder } from './MotorcyclePlaceholder';
import { Search, ArrowUpDown, ChevronRight, RotateCcw } from 'lucide-react';

interface ProductSectionProps {
    initialBrand?: BrandName | 'ALL';
    onSelectMotorcycle: (motor: Motorcycle) => void;
}

export const ProductSection: React.FC<ProductSectionProps> = ({
    initialBrand = 'ALL',
    onSelectMotorcycle,
}) => {
    const [selectedBrand, setSelectedBrand] = useState<BrandName | 'ALL'>(initialBrand);
    const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'name'>('default');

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

    const categoryList = [
        { label: 'Semua Kategori', value: 'ALL' },
        { label: 'Maxi & Matic', value: 'Matic' },
        { label: 'Sport & Balap', value: 'Sport' },
        { label: 'Motor Listrik EV', value: 'Electric' },
        { label: 'Cruiser & Klasik', value: 'Cruiser' },
        { label: 'Adventure & Trail', value: 'Adventure' },
    ];

    // Filter & Sort Logic
    const filteredMotorcycles = useMemo(() => {
        let result = [...MOTORCYCLES];

        if (selectedBrand !== 'ALL') {
            result = result.filter((m) => m.brand === selectedBrand);
        }

        if (selectedCategory !== 'ALL') {
            result = result.filter((m) => m.category === selectedCategory);
        }

        if (searchQuery.trim() !== '') {
            const query = searchQuery.toLowerCase();
            result = result.filter(
                (m) =>
                    m.name.toLowerCase().includes(query) ||
                    m.brand.toLowerCase().includes(query) ||
                    m.powertrain.toLowerCase().includes(query) ||
                    m.category.toLowerCase().includes(query)
            );
        }

        if (sortBy === 'price-asc') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-desc') {
            result.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'name') {
            result.sort((a, b) => a.name.localeCompare(b.name));
        }

        return result;
    }, [selectedBrand, selectedCategory, searchQuery, sortBy]);

    const handleResetFilters = () => {
        setSelectedBrand('ALL');
        setSelectedCategory('ALL');
        setSearchQuery('');
        setSortBy('default');
    };

    return (
        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-8 pb-20 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-white/18 bg-slate-900/45 p-6 sm:p-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] backdrop-blur-md">
                
                {/* Catalog Header */}
                <div className="border-b border-white/10 pb-8">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <span className="text-xs font-bold text-red-400 uppercase tracking-wider block mb-1">
                                Katalog Lengkap Multi-Brand
                            </span>
                            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
                                Seluruh Unit Sepeda Motor
                            </h1>
                            <p className="text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
                                Temukan motor yang paling pas dengan gaya berkendara dan kebutuhan harian Anda. 
                                Seluruh unit terjamin keasliannya dengan garansi resmi dan kemudahan pembiayaan.
                            </p>
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-sm shadow-sm">
                                Menampilkan <strong className="text-red-400 font-extrabold">{filteredMotorcycles.length}</strong> dari {MOTORCYCLES.length} Unit
                            </span>
                        </div>
                    </div>

                    {/* Search & Sort Controls (Frosted Glass Inputs) */}
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-3">
                        <div className="relative md:col-span-8">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari nama motor (contoh: NMAX, ZX-25R, V-Strom, Keeness, RT3, Cruiser)..."
                                className="w-full rounded-xl border border-white/20 bg-slate-800/60 pl-10 pr-4 py-3 text-sm text-white placeholder-slate-400 focus:border-red-500 focus:bg-slate-800/80 focus:outline-none transition-all shadow-sm backdrop-blur-sm"
                            />
                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery('')}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-red-400"
                                >
                                    ✕
                                </button>
                            )}
                        </div>

                        <div className="relative md:col-span-4 flex items-center gap-2">
                            <div className="relative w-full">
                                <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value as any)}
                                    className="w-full appearance-none rounded-xl border border-white/20 bg-slate-800/60 pl-9 pr-8 py-3 text-xs font-bold text-white focus:border-red-500 focus:bg-slate-800/80 focus:outline-none transition-all cursor-pointer shadow-sm backdrop-blur-sm"
                                >
                                    <option value="default" className="bg-slate-900 text-white">Urutan Standar</option>
                                    <option value="price-asc" className="bg-slate-900 text-white">Harga: Terendah ke Tertinggi</option>
                                    <option value="price-desc" className="bg-slate-900 text-white">Harga: Tertinggi ke Terendah</option>
                                    <option value="name" className="bg-slate-900 text-white">Nama Model (A-Z)</option>
                                </select>
                            </div>

                            {(selectedBrand !== 'ALL' || selectedCategory !== 'ALL' || searchQuery !== '') && (
                                <button
                                    onClick={handleResetFilters}
                                    className="shrink-0 rounded-xl border border-white/20 bg-white/10 p-3 text-slate-200 hover:bg-white/20 hover:text-red-400 transition-colors backdrop-blur-sm"
                                    title="Reset Filter"
                                >
                                    <RotateCcw className="h-4 w-4" />
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Brand Pill Filter Tabs (Frosted Glass Buttons) */}
                    <div className="mt-6 flex flex-col gap-2">
                        <span className="text-xs font-bold text-slate-300 uppercase tracking-wide">
                            Pilih Brand:
                        </span>
                        <div className="flex flex-wrap items-center gap-2">
                            {brandFilterList.map((brand) => {
                                const isActive = selectedBrand === brand;
                                return (
                                    <button
                                        key={brand}
                                        onClick={() => setSelectedBrand(brand)}
                                        className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all duration-200 backdrop-blur-sm ${
                                            isActive
                                                ? 'bg-red-600 text-white shadow-md shadow-red-600/40 border border-red-500'
                                                : 'border border-white/15 bg-white/10 text-slate-200 hover:bg-white/20 hover:text-white'
                                        }`}
                                    >
                                        {brand}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Category Secondary Pills */}
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                        {categoryList.map((cat) => {
                            const isActive = selectedCategory === cat.value;
                            return (
                                <button
                                    key={cat.value}
                                    onClick={() => setSelectedCategory(cat.value)}
                                    className={`rounded-full px-3 py-1 text-xs font-bold transition-all backdrop-blur-sm ${
                                        isActive
                                            ? 'bg-red-500/30 text-white border border-red-400'
                                            : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/15 hover:text-white'
                                    }`}
                                >
                                    {cat.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Catalog Grid of Frosted Glass Cards */}
                <div className="mt-8">
                    {filteredMotorcycles.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filteredMotorcycles.map((motor) => (
                                <div
                                    key={motor.id}
                                    className="group flex flex-col justify-between rounded-2xl border border-white/15 bg-slate-900/50 backdrop-blur-md p-4 transition-all duration-200 hover:border-red-500/50 hover:bg-slate-900/70 hover:shadow-xl hover:-translate-y-1 shadow-lg"
                                >
                                    <div>
                                        <MotorcyclePlaceholder
                                            brand={motor.brand}
                                            category={motor.category}
                                            isElectric={motor.isElectric}
                                            modelName={motor.name}
                                            className="mb-4"
                                        />

                                        <div className="flex items-center justify-between gap-2 mb-2">
                                            <span className="rounded-md bg-red-500/20 border border-red-500/30 px-2 py-0.5 text-xs font-bold text-red-300">
                                                {motor.brand}
                                            </span>
                                            <span className="text-xs font-semibold text-slate-300">
                                                {motor.category}
                                            </span>
                                        </div>

                                        <h3 className="font-heading text-base font-extrabold text-white group-hover:text-red-400 transition-colors line-clamp-1">
                                            {motor.name}
                                        </h3>

                                        <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed font-medium">
                                            {motor.powertrain}
                                        </p>

                                        {/* Specs Matrix */}
                                        <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-white">
                                            <div className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5">
                                                <span className="text-slate-400 block text-[10px] font-bold">TENAGA</span>
                                                <span className="font-extrabold truncate block">{motor.power}</span>
                                            </div>
                                            <div className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5">
                                                <span className="text-slate-400 block text-[10px] font-bold">TORSI</span>
                                                <span className="font-extrabold truncate block">{motor.torque}</span>
                                            </div>
                                        </div>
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
                                            <span>Lihat Spesifikasi Lengkap</span>
                                            <ChevronRight className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-16 text-center">
                            <p className="font-heading text-lg font-bold text-white">
                                Tidak ada motor yang sesuai dengan pencarian Anda
                            </p>
                            <p className="text-xs text-slate-400 mt-1 font-medium">
                                Silakan ubah kata kunci pencarian atau reset filter kategori.
                            </p>
                            <button
                                onClick={handleResetFilters}
                                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-red-700 shadow-sm border border-red-500/50"
                            >
                                <RotateCcw className="h-4 w-4" />
                                <span>Reset Semua Filter</span>
                            </button>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};
