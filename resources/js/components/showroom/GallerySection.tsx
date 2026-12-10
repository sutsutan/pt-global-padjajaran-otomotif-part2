import React, { useState } from 'react';
import { GALLERY_ITEMS, GalleryItem } from '@/data/gallery-data';
import { X, Image as ImageIcon } from 'lucide-react';

export const GallerySection: React.FC = () => {
    const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);

    return (
        <div className="mx-auto max-w-7xl px-4 pt-8 pb-20 sm:px-6 lg:px-8">
            <div className="border-b border-slate-200 pb-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#A31212]">
                    Dokumentasi
                </p>
                <h1 className="mt-1 font-heading text-3xl font-extrabold text-[#0F172A]">
                    Galeri Showroom
                </h1>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {GALLERY_ITEMS.map((item) => {
                    const ratioClass =
                        item.aspectRatio === '4:5' ? 'aspect-[4/5]' :
                        item.aspectRatio === '1:1' ? 'aspect-square' :
                        item.aspectRatio === '21:9' ? 'aspect-[21/9]' : 'aspect-[16/9]';

                    return (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => setActiveLightboxItem(item)}
                            className={`group relative overflow-hidden rounded-lg border border-slate-200 bg-slate-50 text-left transition-colors hover:border-[#A31212] ${item.colSpan}`}
                        >
                            {/* TODO: Ganti placeholder ini dengan foto gallery asli (<img src="..." alt="[Foto Gallery]" className="h-full w-full object-cover" />) */}
                            <div className={`relative w-full ${ratioClass} flex flex-col items-center justify-center p-6 text-center`}>
                                <ImageIcon className="h-7 w-7 text-slate-400 mb-2 group-hover:text-[#A31212] transition-colors" />
                                <p className="font-heading text-sm font-bold text-[#0F172A]">
                                    [Foto Gallery]
                                </p>
                            </div>
                        </button>
                    );
                })}
            </div>

            {activeLightboxItem && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div
                        onClick={() => setActiveLightboxItem(null)}
                        className="fixed inset-0 bg-black/60"
                    />

                    <div className="relative z-10 w-full max-w-xl rounded-lg border border-slate-200 bg-white p-6 text-[#0F172A] shadow-xl">
                        <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
                            <span className="text-xs font-bold text-[#A31212]">
                                Galeri Showroom
                            </span>
                            <button
                                onClick={() => setActiveLightboxItem(null)}
                                className="rounded p-1 text-slate-400 hover:text-[#0F172A]"
                                aria-label="Tutup"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="aspect-video w-full rounded border border-slate-200 bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
                            <ImageIcon className="h-9 w-9 text-slate-400 mb-2" />
                            <p className="text-sm font-bold text-[#0F172A]">[Foto Gallery]</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
