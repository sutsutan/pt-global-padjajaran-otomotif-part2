import React, { useState } from 'react';
import { Menu, X, Phone, Calculator, ChevronRight } from 'lucide-react';

export type NavTab = 'HOME' | 'PRODUCT' | 'GALLERY' | 'ABOUT US';

interface ShowroomNavbarProps {
    activeTab: NavTab;
    onSelectTab: (tab: NavTab) => void;
    onOpenCreditCalc?: () => void;
}

export const ShowroomNavbar: React.FC<ShowroomNavbarProps> = ({
    activeTab,
    onSelectTab,
    onOpenCreditCalc,
}) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Exact 4 navigation items: HOME, PRODUCT, GALLERY, ABOUT US
    const navItems: NavTab[] = ['HOME', 'PRODUCT', 'GALLERY', 'ABOUT US'];

    const handleTabClick = (tab: NavTab) => {
        onSelectTab(tab);
        setMobileMenuOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-900/40 backdrop-blur-md shadow-lg transition-all duration-200">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                
                {/* Left: Professional Dealer Logo */}
                <div 
                    onClick={() => handleTabClick('HOME')}
                    className="flex cursor-pointer items-center gap-3 select-none group"
                >
                    {/* Frosted Glass Emblem with Red Accent */}
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 border border-white/20 text-white shadow-md backdrop-blur-md transition-transform duration-200 group-hover:scale-105 group-hover:border-red-500/50">
                        <span className="font-heading text-sm font-extrabold tracking-tight">
                            <span className="text-white">G</span>
                            <span className="text-red-500">P</span>
                            <span className="text-slate-300">O</span>
                        </span>
                    </div>

                    <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                            <span className="font-heading text-lg font-extrabold tracking-tight text-white group-hover:text-red-400 transition-colors">
                                Global Padjajaran Otomotif
                            </span>
                            <span className="rounded-full bg-red-500/20 px-2 py-0.5 text-[10px] font-bold text-red-400 border border-red-500/30 hidden sm:inline-block">
                                RESMI
                            </span>
                        </div>
                        <span className="text-xs font-semibold text-slate-300">
                            Dealer Resmi 8 Brand Sepeda Motor
                        </span>
                    </div>
                </div>

                {/* Center / Right: Exactly 4 Clean Navigation Items */}
                <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
                    {navItems.map((item) => {
                        const isActive = activeTab === item;
                        return (
                            <button
                                key={item}
                                onClick={() => handleTabClick(item)}
                                className={`relative px-4 py-2 font-heading text-sm font-bold tracking-wide transition-all duration-200 rounded-lg ${
                                    isActive
                                        ? 'text-red-400 bg-white/10 border border-white/15 shadow-sm'
                                        : 'text-slate-200 hover:text-white hover:bg-white/5'
                                }`}
                            >
                                <span>{item}</span>
                                
                                {/* Bottom active indicator line in Racing Red (#EF4444) */}
                                {isActive && (
                                    <span className="absolute bottom-0 left-3 right-3 h-[2.5px] bg-[#EF4444] rounded-full shadow-[0_0_8px_rgba(239,68,68,0.6)]" />
                                )}
                            </button>
                        );
                    })}
                </nav>

                {/* Right Action: Credit Simulation (Frosted Glass) & WhatsApp Sales (Red) */}
                <div className="hidden lg:flex items-center gap-3">
                    {onOpenCreditCalc && (
                        <button
                            onClick={onOpenCreditCalc}
                            className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition-all hover:bg-white/20 hover:border-white/30 backdrop-blur-md shadow-xs"
                        >
                            <Calculator className="h-4 w-4 text-red-400" />
                            <span>Simulasi Cicilan</span>
                        </button>
                    )}

                    <a
                        href="https://wa.me/6281234567890?text=Halo%20Global%20Padjajaran%20Otomotif,%20saya%20ingin%20konsultasi%20pembelian%20unit%20motor"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-red-600/30 transition-all hover:bg-red-700 active:scale-95 border border-red-500/50"
                    >
                        <Phone className="h-4 w-4" />
                        <span>Hubungi Sales</span>
                    </a>
                </div>

                {/* Mobile Hamburger Toggle */}
                <div className="flex md:hidden items-center gap-2">
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="rounded-lg border border-white/20 bg-white/10 p-2 text-slate-200 hover:text-white focus:outline-none"
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Drawer (Frosted Glass) */}
            {mobileMenuOpen && (
                <div className="border-b border-white/15 bg-slate-900/90 backdrop-blur-xl px-4 pt-3 pb-6 shadow-2xl md:hidden">
                    <div className="flex flex-col space-y-2">
                        {navItems.map((item) => {
                            const isActive = activeTab === item;
                            return (
                                <button
                                    key={item}
                                    onClick={() => handleTabClick(item)}
                                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-left font-heading text-sm font-bold transition-colors ${
                                        isActive
                                            ? 'border-l-4 border-red-500 bg-white/10 text-red-400'
                                            : 'text-slate-200 hover:bg-white/5 hover:text-white'
                                    }`}
                                >
                                    <span>{item}</span>
                                    {isActive ? (
                                        <span className="text-xs font-bold text-red-400">Aktif</span>
                                    ) : (
                                        <ChevronRight className="h-4 w-4 text-slate-400" />
                                    )}
                                </button>
                            );
                        })}

                        <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
                            {onOpenCreditCalc && (
                                <button
                                    onClick={() => {
                                        setMobileMenuOpen(false);
                                        onOpenCreditCalc();
                                    }}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 py-2.5 text-xs font-bold text-white"
                                >
                                    <Calculator className="h-4 w-4 text-red-400" />
                                    <span>Simulasi Cicilan Kredit</span>
                                </button>
                            )}

                            <a
                                href="https://wa.me/6281234567890?text=Halo%20Global%20Padjajaran%20Otomotif,%20saya%20ingin%20konsultasi%20pembelian%20unit%20motor"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-2.5 text-xs font-bold text-white shadow-md shadow-red-600/30"
                            >
                                <Phone className="h-4 w-4" />
                                <span>Hubungi Sales via WhatsApp</span>
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};
