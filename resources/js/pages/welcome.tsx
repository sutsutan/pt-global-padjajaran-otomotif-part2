import React, { useState, useEffect } from 'react';
import { Head } from '@inertiajs/react';
import { NavTab, ShowroomNavbar } from '@/components/showroom/ShowroomNavbar';
import { PersistentBackgroundSlider } from '@/components/showroom/PersistentBackgroundSlider';
import { HomeSection } from '@/components/showroom/HomeSection';
import { ProductSection } from '@/components/showroom/ProductSection';
import { GallerySection } from '@/components/showroom/GallerySection';
import { AboutSection } from '@/components/showroom/AboutSection';
import { ShowroomFooter } from '@/components/showroom/ShowroomFooter';
import { MotorcycleDetailModal } from '@/components/showroom/MotorcycleDetailModal';
import { CreditCalculatorModal } from '@/components/showroom/CreditCalculatorModal';
import { BrandName, Motorcycle } from '@/data/motorcycle-data';

export default function Welcome() {
    // SPA Active Tab State: Persistent across application
    const [activeTab, setActiveTab] = useState<NavTab>('HOME');
    
    // Product Section Brand Filter State passed when clicking from Home
    const [productBrandFilter, setProductBrandFilter] = useState<BrandName | 'ALL'>('ALL');

    // Selected Motorcycle for Modal Detail Sheet
    const [selectedMotorcycle, setSelectedMotorcycle] = useState<Motorcycle | null>(null);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

    // Standalone Credit Calculator Modal
    const [isCreditCalcOpen, setIsCreditCalcOpen] = useState(false);

    // URL Hash Synchronization for SPA History Support
    useEffect(() => {
        const handleHashChange = () => {
            const hash = window.location.hash.toLowerCase();
            if (hash === '#product' || hash === '#produk') {
                setActiveTab('PRODUCT');
            } else if (hash === '#gallery' || hash === '#galeri') {
                setActiveTab('GALLERY');
            } else if (hash === '#about' || hash === '#about-us' || hash === '#tentang-kami') {
                setActiveTab('ABOUT US');
            } else {
                setActiveTab('HOME');
            }
        };

        // Initialize from hash
        handleHashChange();

        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    const handleSelectTab = (tab: NavTab) => {
        setActiveTab(tab);
        const hashMap: Record<NavTab, string> = {
            'HOME': '#home',
            'PRODUCT': '#product',
            'GALLERY': '#gallery',
            'ABOUT US': '#about-us',
        };
        window.history.pushState(null, '', hashMap[tab]);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleNavigateToProduct = (brandFilter: BrandName | 'ALL' = 'ALL') => {
        setProductBrandFilter(brandFilter);
        setActiveTab('PRODUCT');
        window.history.pushState(null, '', '#product');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleOpenDetailModal = (motor: Motorcycle) => {
        setSelectedMotorcycle(motor);
        setIsDetailModalOpen(true);
    };

    const handleCloseDetailModal = () => {
        setIsDetailModalOpen(false);
    };

    return (
        <div className="relative min-h-screen bg-[#0B1120] text-slate-100 font-sans selection:bg-red-600 selection:text-white">
            <Head>
                <title>PT Global Padjajaran Otomotif - Dealer Resmi Multi-Brand</title>
                <meta
                    name="description"
                    content="Dealer resmi 8 brand sepeda motor konvensional dan listrik di Indonesia: Yamaha, Suzuki, Honda, Kawasaki, WMoto, SM Sport, Yadea, dan HTM."
                />
            </Head>

            {/* =========================================================
                PERSISTENT SLIDING BACKGROUND (GLOBAL & UNINTERRUPTED)
                This component never unmounts, never re-renders, and 
                continues smoothly across all tab switches!
            ========================================================= */}
            <PersistentBackgroundSlider />

            {/* Fixed Minimalist Navbar */}
            <ShowroomNavbar
                activeTab={activeTab}
                onSelectTab={handleSelectTab}
                onOpenCreditCalc={() => setIsCreditCalcOpen(true)}
            />

            {/* =========================================================
                DYNAMIC SPA CONTENT TABS
                Transitions smoothly above the persistent background
            ========================================================= */}
            <main className="relative z-10 min-h-[calc(100vh-80px)] transition-opacity duration-300">
                {activeTab === 'HOME' && (
                    <div className="animate-in fade-in duration-300">
                        <HomeSection
                            onNavigateToProduct={handleNavigateToProduct}
                            onSelectMotorcycle={handleOpenDetailModal}
                            onOpenCreditCalc={() => setIsCreditCalcOpen(true)}
                        />
                    </div>
                )}

                {activeTab === 'PRODUCT' && (
                    <div className="animate-in fade-in duration-300">
                        <ProductSection
                            initialBrand={productBrandFilter}
                            onSelectMotorcycle={handleOpenDetailModal}
                        />
                    </div>
                )}

                {activeTab === 'GALLERY' && (
                    <div className="animate-in fade-in duration-300">
                        <GallerySection />
                    </div>
                )}

                {activeTab === 'ABOUT US' && (
                    <div className="animate-in fade-in duration-300">
                        <AboutSection />
                    </div>
                )}
            </main>

            {/* Industrial Editorial Footer */}
            <ShowroomFooter onSelectTab={handleSelectTab} />

            {/* Motorcycle Detail Modal */}
            <MotorcycleDetailModal
                motorcycle={selectedMotorcycle}
                isOpen={isDetailModalOpen}
                onClose={handleCloseDetailModal}
            />

            {/* Standalone Credit Calculator Modal */}
            <CreditCalculatorModal
                isOpen={isCreditCalcOpen}
                onClose={() => setIsCreditCalcOpen(false)}
            />
        </div>
    );
}
