import React from 'react';
import { NavTab } from './ShowroomNavbar';
import { BRANDS } from '@/data/motorcycle-data';
import { ArrowUp, Phone, Mail, MapPin } from 'lucide-react';

interface ShowroomFooterProps {
    onSelectTab: (tab: NavTab) => void;
    onNavigateToFaq: () => void;
}

export const ShowroomFooter: React.FC<ShowroomFooterProps> = ({ onSelectTab, onNavigateToFaq }) => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="border-t border-slate-200 bg-[#0F172A] text-slate-300">
            <div className="mx-auto max-w-7xl px-4 pt-12 pb-8 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-8 border-b border-white/10">
                    <div className="lg:col-span-2 space-y-3">
                        <div className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 items-center justify-center rounded bg-[#A31212] text-xs font-extrabold text-white">
                                GPO
                            </span>
                            <span className="font-heading text-base font-bold text-white">
                                Global Padjajaran Otomotif
                            </span>
                        </div>

                        <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                            Showroom & Exportir Resmi 8 Brand Sepeda Motor Konvensional dan Listrik di Indonesia.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
                            Navigasi
                        </h4>
                        <ul className="space-y-2 text-xs">
                            {(['HOME', 'PRODUCT', 'GALLERY', 'ABOUT US'] as NavTab[]).map((tab) => (
                                <li key={tab}>
                                    <button
                                        onClick={() => {
                                            onSelectTab(tab);
                                            window.scrollTo({ top: 0, behavior: 'smooth' });
                                        }}
                                        className="hover:text-white transition-colors"
                                    >
                                        {tab}
                                    </button>
                                </li>
                            ))}
                            <li>
                                <button
                                    onClick={onNavigateToFaq}
                                    className="hover:text-white transition-colors"
                                >
                                    FAQ
                                </button>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
                            Brand Resmi
                        </h4>
                        <ul className="grid grid-cols-2 gap-1.5 text-xs text-slate-400">
                            {BRANDS.map((b) => (
                                <li key={b.name}>{b.name}</li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
                            Kontak
                        </h4>
                        <div className="space-y-2 text-xs text-slate-400">
                            <p className="flex items-center gap-2">
                                <Phone className="h-3.5 w-3.5 text-red-400" />
                                <span>+62 812-3456-7890</span>
                            </p>
                            <p className="flex items-center gap-2">
                                <Mail className="h-3.5 w-3.5 text-red-400" />
                                <span>halo@padjajaran-oto.co.id</span>
                            </p>
                            <p className="flex items-start gap-2">
                                <MapPin className="h-3.5 w-3.5 text-red-400 shrink-0 mt-0.5" />
                                <span>Jl. Pajajaran No. 88, Jawa Barat</span>
                            </p>
                        </div>
                    </div>
                </div>

                <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
                    <p>
                        ©{' '}
                        <a
                            href="https://github.com/sutsutan"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-white underline-offset-4 hover:underline transition-colors"
                        >
                            2026 By Sutan Bariq SMK Metland School
                        </a>{' '}
                        | PT Global Padjajaran Otomotif
                    </p>

                    <button
                        onClick={scrollToTop}
                        className="inline-flex items-center gap-1.5 rounded border border-white/15 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white transition-colors"
                    >
                        <span>Kembali ke Atas</span>
                        <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                </div>
            </div>
        </footer>
    );
};
