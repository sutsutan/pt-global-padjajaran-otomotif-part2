import React, { useState } from 'react';
import { GALLERY_ITEMS, GalleryItem } from '@/data/gallery-data';
import { X, Image as ImageIcon, Maximize2 } from 'lucide-react';

export const GallerySection: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
    const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);

    const categories = [
        { label: 'Semua Dokumentasi', value: 'ALL' },
        { label: 'Serah Terima Unit', value: 'Serah Terima' },
        { label: 'Showroom & Lounge', value: 'Showroom' },
        { label: 'Uji Coba Test Ride', value: 'Test Ride' },
        { label: 'Fasilitas & Bengkel', value: 'Fasilitas' },
    ];

    const filteredItems = selectedCategory === 'ALL'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

    return (
        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-8 pb-20 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-white/18 bg-slate-900/45 p-6 sm:p-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] backdrop-blur-md">
                
                {/* Header */}
                <div className="border-b border-white/10 pb-8">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <span className="text-xs font-bold text-red-400 uppercase tracking-wider block mb-1">
                                Dokumentasi & Komunitas Biker
                            </span>
                            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
                                Galeri Showroom & Aktivitas
                            </h1>
                            <p className="text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
                                Dokumentasi kegiatan serah terima unit konsumen, suasana showroom, fasilitas servis resmi, 
                                dan lintasan test ride privat Global Padjajaran Otomotif.
                            </p>
                        </div>

                        {/* Category filter pills */}
                        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                            {categories.map((cat) => {
                                const isActive = selectedCategory === cat.value;
                                return (
                                    <button
                                        key={cat.value}
                                        onClick={() => setSelectedCategory(cat.value)}
                                        className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition-all duration-200 backdrop-blur-sm ${
                                            isActive
                                                ? 'bg-red-600 text-white shadow-md shadow-red-600/40 border border-red-500'
                                                : 'border border-white/15 bg-white/10 text-slate-200 hover:bg-white/20 hover:text-white'
                                        }`}
                                    >
                                        {cat.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Asymmetric Masonry Grid / Bento Showcase with Frosted Blur Cards */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredItems.map((item) => {
                        const ratioClass = 
                            item.aspectRatio === '4:5' ? 'aspect-[4/5]' :
                            item.aspectRatio === '1:1' ? 'aspect-square' :
                            item.aspectRatio === '21:9' ? 'aspect-[21/9]' : 'aspect-[16/9]';

                        return (
                            <div
                                key={item.id}
                                onClick={() => setActiveLightboxItem(item)}
                                className={`group relative overflow-hidden rounded-2xl border border-white/15 bg-slate-800/60 backdrop-blur-md transition-all duration-200 hover:border-red-500/50 hover:shadow-2xl hover:bg-slate-800/80 cursor-pointer ${item.colSpan}`}
                            >
                                <div className={`relative w-full ${ratioClass} overflow-hidden`}>
                                    
                                    {/* Placeholder Content */}
                                    <div className="absolute inset-0 bg-slate-900/60 flex flex-col items-center justify-center p-6 text-center">
                                        <div className="mb-2 rounded-full bg-white/10 border border-white/20 p-3 text-white shadow-sm transition-transform duration-200 group-hover:scale-110 group-hover:text-red-400">
                                            <ImageIcon className="h-6 w-6" />
                                        </div>

                                        <div className="rounded-full bg-slate-900/80 border border-white/20 px-3 py-1 text-xs font-bold text-white shadow-sm backdrop-blur-sm">
                                            {item.title}
                                        </div>

                                        <span className="mt-1.5 text-xs text-slate-300 font-semibold">
                                            {item.subtitle}
                                        </span>
                                    </div>

                                    {/* Top Left Tag */}
                                    <div className="absolute top-3 left-3 z-10 rounded-full bg-slate-900/80 px-3 py-1 text-[11px] font-bold text-white border border-white/20 shadow-sm backdrop-blur-sm">
                                        {item.category}
                                    </div>

                                    {/* Hover Caption Overlay in Deep Navy Blur */}
                                    <div className="absolute inset-0 z-20 flex flex-col justify-end bg-gradient-to-t from-slate-950/95 via-slate-900/80 to-transparent p-6 opacity-0 transition-opacity duration-200 group-hover:opacity-100 text-white backdrop-blur-xs">
                                        <div className="translate-y-2 transition-transform duration-200 group-hover:translate-y-0">
                                            <span className="text-xs font-bold text-red-400 uppercase tracking-wider">
                                                {item.subtitle}
                                            </span>
                                            <h3 className="font-heading text-lg font-extrabold text-white mt-1">
                                                {item.title}
                                            </h3>
                                            <p className="mt-1 text-xs text-slate-200 line-clamp-2 leading-relaxed">
                                                {item.description}
                                            </p>
                                            <div className="mt-3 flex items-center justify-between border-t border-white/20 pt-2 text-[11px] text-slate-300 font-medium">
                                                <span>{item.date}</span>
                                                <span className="flex items-center gap-1 text-red-300 font-bold">
                                                    <Maximize2 className="h-3.5 w-3.5" />
                                                    Perbesar Foto
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Lightbox Modal (Frosted Glass) */}
                {activeLightboxItem && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
                        <div 
                            onClick={() => setActiveLightboxItem(null)} 
                            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md" 
                        />

                        <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl bg-slate-900/90 backdrop-blur-xl border border-white/20 text-white shadow-2xl">
                            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                                <div className="flex items-center gap-2">
                                    <span className="rounded-full bg-red-500/20 border border-red-500/30 px-2.5 py-0.5 text-xs font-bold text-red-300">
                                        {activeLightboxItem.category}
                                    </span>
                                    <span className="text-xs font-bold text-slate-300">
                                        {activeLightboxItem.locationBadge}
                                    </span>
                                </div>
                                <button
                                    onClick={() => setActiveLightboxItem(null)}
                                    className="rounded-full p-1 text-slate-300 hover:bg-white/10 hover:text-white"
                                >
                                    <X className="h-5 w-5" />
                                </button>
                            </div>

                            <div className="p-6 space-y-4">
                                <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/15 bg-slate-800/80 flex flex-col items-center justify-center text-center p-6">
                                    <ImageIcon className="h-10 w-10 text-slate-400 mb-2" />
                                    <p className="text-sm font-bold text-white">
                                        {activeLightboxItem.title}
                                    </p>
                                    <p className="text-xs text-slate-300 mt-1 font-medium">
                                        Dokumentasi Resmi Global Padjajaran Otomotif
                                    </p>
                                </div>

                                <div>
                                    <h3 className="font-heading text-xl font-extrabold text-white">
                                        {activeLightboxItem.title}
                                    </h3>
                                    <p className="text-xs font-bold text-red-400 mt-0.5">
                                        {activeLightboxItem.subtitle}
                                    </p>
                                    <p className="mt-2 text-sm text-slate-200 leading-relaxed font-medium">
                                        {activeLightboxItem.description}
                                    </p>
                                </div>

                                <div className="flex items-center justify-between border-t border-white/10 pt-3 text-xs text-slate-400 font-medium">
                                    <span>Waktu Dokumentasi: {activeLightboxItem.date}</span>
                                    <span>Arsip Dealer Resmi GPO</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};
