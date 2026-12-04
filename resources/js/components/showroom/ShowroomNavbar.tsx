import React, { useState } from 'react';
import { Menu, X, Phone, Calculator, Shield } from 'lucide-react';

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
    const navItems: NavTab[] = ['HOME', 'PRODUCT', 'GALLERY', 'ABOUT US'];

    const handleTabClick = (tab: NavTab) => {
        onSelectTab(tab);
        setMobileMenuOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <header className="sticky top-0 z-50 w-full bg-[#A31212]/95 backdrop-blur-md text-white shadow-sm">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Left: Clean Emblem & Dealer Name */}
                <button
                    onClick={() => handleTabClick('HOME')}
                    className="flex items-center gap-2.5 text-left"
                >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/30 bg-white/10">
                        <Shield className="h-4 w-4 text-white" />
                    </span>
                    <div className="leading-tight">
                        <span className="block font-heading text-sm sm:text-base font-bold text-white">
                            Global Padjajaran Otomotif
                        </span>
                        <span className="hidden sm:block text-[11px] text-white/80">
                            Dealer Resmi Multi-Brand
                        </span>
                    </div>
                </button>

                {/* Center: Exact 4 Navigation Items */}
                <nav className="hidden md:flex items-center gap-6">
                    {navItems.map((item) => {
                        const isActive = activeTab === item;
                        return (
                            <button
                                key={item}
                                onClick={() => handleTabClick(item)}
                                className={`relative py-2 text-sm font-medium transition-colors ${
                                    isActive ? 'text-white font-bold' : 'text-white/85 hover:text-white'
                                }`}
                            >
                                {item}
                                {isActive && (
                                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-white rounded-full" />
                                )}
                            </button>
                        );
                    })}
                </nav>

                {/* Right: Clean Outlined Utility Buttons */}
                <div className="hidden md:flex items-center gap-2">
                    {onOpenCreditCalc && (
                        <button
                            onClick={onOpenCreditCalc}
                            className="flex items-center gap-1.5 rounded border border-white/35 bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/20 transition-colors"
                        >
                            <Calculator className="h-3.5 w-3.5" />
                            <span>Simulasi Kredit</span>
                        </button>
                    )}

                    <a
                        href="https://wa.me/6281234567890?text=Halo%20Global%20Padjajaran%20Otomotif,%20saya%20ingin%20konsultasi%20pembelian%20unit%20motor"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 rounded border border-white/35 bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/20 transition-colors"
                    >
                        <Phone className="h-3.5 w-3.5" />
                        <span>Hubungi Sales</span>
                    </a>
                </div>

                {/* Mobile Hamburger */}
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="rounded border border-white/30 p-2 text-white md:hidden"
                    aria-label="Toggle menu"
                >
                    {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </div>

            {/* Mobile Drawer */}
            {mobileMenuOpen && (
                <div className="border-t border-white/15 bg-[#8E0E0E] px-4 py-4 md:hidden space-y-2">
                    {navItems.map((item) => {
                        const isActive = activeTab === item;
                        return (
                            <button
                                key={item}
                                onClick={() => handleTabClick(item)}
                                className={`block w-full rounded px-3 py-2 text-left text-sm font-medium ${
                                    isActive
                                        ? 'bg-white/15 text-white font-bold'
                                        : 'text-white/85 hover:bg-white/10 hover:text-white'
                                }`}
                            >
                                {item}
                            </button>
                        );
                    })}

                    <div className="pt-2 border-t border-white/15 flex flex-col gap-2">
                        {onOpenCreditCalc && (
                            <button
                                onClick={() => {
                                    setMobileMenuOpen(false);
                                    onOpenCreditCalc();
                                }}
                                className="flex w-full items-center justify-center gap-2 rounded border border-white/30 py-2 text-xs font-semibold text-white"
                            >
                                <Calculator className="h-4 w-4" />
                                <span>Simulasi Kredit</span>
                            </button>
                        )}
                        <a
                            href="https://wa.me/6281234567890?text=Halo%20Global%20Padjajaran%20Otomotif,%20saya%20ingin%20konsultasi%20pembelian%20unit%20motor"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex w-full items-center justify-center gap-2 rounded bg-white py-2 text-xs font-bold text-[#A31212]"
                        >
                            <Phone className="h-4 w-4" />
                            <span>Hubungi Sales</span>
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
};
