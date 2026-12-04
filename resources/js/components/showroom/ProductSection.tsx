import React, { useState, useMemo, useEffect } from 'react';
import { BrandName, MOTORCYCLES, Motorcycle } from '@/data/motorcycle-data';
import { MotorcycleCard } from './MotorcycleCard';
import { Search, RotateCcw } from 'lucide-react';

interface ProductSectionProps {
    initialBrand?: BrandName | 'ALL';
    initialCategory?: string;
    onSelectMotorcycle: (motor: Motorcycle) => void;
}

export const ProductSection: React.FC<ProductSectionProps> = ({
    initialBrand = 'ALL',
    initialCategory = 'ALL',
    onSelectMotorcycle,
}) => {
    const [selectedBrand, setSelectedBrand] = useState<BrandName | 'ALL'>(initialBrand);
    const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'name'>('default');

    useEffect(() => {
        setSelectedBrand(initialBrand);
    }, [initialBrand]);

    useEffect(() => {
        setSelectedCategory(initialCategory);
    }, [initialCategory]);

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
        { label: 'Matic', value: 'Matic' },
        { label: 'Sport', value: 'Sport' },
        { label: 'Listrik EV', value: 'Electric' },
        { label: 'Cruiser', value: 'Cruiser' },
        { label: 'Adventure', value: 'Adventure' },
    ];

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
        <div className="mx-auto max-w-7xl px-4 pt-8 pb-20 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
                <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#A31212]">
                        Katalog Multi-Brand
                    </p>
                    <h1 className="mt-1 font-heading text-3xl font-extrabold text-[#0F172A]">
                        Katalog Sepeda Motor
                    </h1>
                </div>

                <span className="text-xs font-medium text-slate-600">
                    Menampilkan <strong className="text-[#0F172A]">{filteredMotorcycles.length}</strong> dari {MOTORCYCLES.length} unit
                </span>
            </div>

            <div className="mt-6 space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Cari nama motor atau brand..."
                            className="w-full rounded border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-[#0F172A] placeholder-slate-400 focus:border-[#A31212] focus:outline-none"
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value as 'default' | 'price-asc' | 'price-desc' | 'name')}
                            className="rounded border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0F172A] focus:border-[#A31212] focus:outline-none"
                        >
                            <option value="default">Urutan Standar</option>
                            <option value="price-asc">Harga: Terendah</option>
                            <option value="price-desc">Harga: Tertinggi</option>
                            <option value="name">Nama: A-Z</option>
                        </select>

                        {(selectedBrand !== 'ALL' || selectedCategory !== 'ALL' || searchQuery !== '') && (
                            <button
                                onClick={handleResetFilters}
                                className="rounded border border-slate-300 bg-white p-2.5 text-slate-600 hover:border-[#A31212] hover:text-[#A31212]"
                                title="Reset Filter"
                            >
                                <RotateCcw className="h-4 w-4" />
                            </button>
                        )}
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                    {brandFilterList.map((brand) => {
                        const isActive = selectedBrand === brand;
                        return (
                            <button
                                key={brand}
                                onClick={() => setSelectedBrand(brand)}
                                className={`rounded px-3.5 py-1.5 text-xs font-semibold transition-colors ${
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

                <div className="flex flex-wrap items-center gap-1.5">
                    {categoryList.map((cat) => {
                        const isActive = selectedCategory === cat.value;
                        return (
                            <button
                                key={cat.value}
                                onClick={() => setSelectedCategory(cat.value)}
                                className={`rounded px-3 py-1 text-xs font-semibold transition-colors ${
                                    isActive
                                        ? 'bg-[#0F172A] text-white'
                                        : 'text-slate-600 hover:bg-slate-100'
                                }`}
                            >
                                {cat.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="mt-8">
                {filteredMotorcycles.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                        {filteredMotorcycles.map((motor) => (
                            <MotorcycleCard
                                key={motor.id}
                                motor={motor}
                                onSelect={onSelectMotorcycle}
                                actionLabel="Spesifikasi"
                            />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-12 text-center">
                        <p className="font-heading text-base font-bold text-[#0F172A]">
                            Tidak ada motor yang sesuai
                        </p>
                        <button
                            onClick={handleResetFilters}
                            className="mt-4 inline-flex items-center gap-1.5 rounded bg-[#A31212] px-4 py-2 text-xs font-bold text-white hover:bg-[#850E0E]"
                        >
                            <RotateCcw className="h-3.5 w-3.5" />
                            <span>Reset Filter</span>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};
