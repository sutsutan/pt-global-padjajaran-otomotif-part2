import React from 'react';
import { NavTab } from './ShowroomNavbar';
import { BRANDS } from '@/data/motorcycle-data';
import { ArrowUp, Phone, Mail, MapPin } from 'lucide-react';

interface ShowroomFooterProps {
    onSelectTab: (tab: NavTab) => void;
}

export const ShowroomFooter: React.FC<ShowroomFooterProps> = ({ onSelectTab }) => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="relative z-10 border-t border-white/10 bg-[#0B1120]/80 backdrop-blur-md text-slate-300">
            <div className="mx-auto max-w-7xl px-4 pt-14 pb-10 sm:px-6 lg:px-8">
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-10 border-b border-white/10">
                    
                    {/* Brand Info */}
                    <div className="lg:col-span-2 space-y-3">
                        <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-600 text-white font-extrabold text-sm shadow-md border border-red-500/40">
                                GPO
                            </div>
                            <span className="font-heading text-lg font-extrabold text-white">
                                Global Padjajaran Otomotif
                            </span>
                        </div>

                        <p className="text-xs text-slate-400 leading-relaxed max-w-sm font-medium">
                            Showroom & Dealer Resmi 8 Brand Sepeda Motor Konvensional dan Listrik di Indonesia. 
                            Melayani dengan sepenuh hati, jujur, ramah, dan bergaransi resmi pabrikan.
                        </p>
                    </div>

                    {/* Navigation */}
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
                                        className="hover:text-red-400 font-semibold transition-colors"
                                    >
                                        {tab}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* 8 Official Brands */}
                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
                            8 Brand Resmi
                        </h4>
                        <ul className="grid grid-cols-2 gap-1.5 text-xs font-medium">
                            {BRANDS.map((b) => (
                                <li key={b.name} className="text-slate-400 hover:text-white transition-colors">
                                    • {b.name}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
                            Kontak Showroom
                        </h4>
                        <div className="space-y-2 text-xs">
                            <p className="flex items-center gap-2">
                                <Phone className="h-3.5 w-3.5 text-red-400" />
                                <span>+62 812-3456-7890</span>
                            </p>
                            <p className="flex items-center gap-2">
                                <Mail className="h-3.5 w-3.5 text-red-400" />
                                <span>halo@padjajaran-oto.co.id</span>
                            </p>
                            <p className="flex items-start gap-2 text-slate-400">
                                <MapPin className="h-3.5 w-3.5 text-red-400 shrink-0 mt-0.5" />
                                <span>Jl. Pajajaran No. 88, Jawa Barat</span>
                            </p>
                        </div>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
                    <p>
                        © {new Date().getFullYear()} PT Global Padjajaran Otomotif. Seluruh hak cipta dilindungi.
                    </p>

                    <button
                        onClick={scrollToTop}
                        className="flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-slate-200 hover:bg-white/20 hover:text-white transition-colors backdrop-blur-sm"
                    >
                        <span>Kembali ke Atas</span>
                        <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                </div>

            </div>
        </footer>
    );
};
