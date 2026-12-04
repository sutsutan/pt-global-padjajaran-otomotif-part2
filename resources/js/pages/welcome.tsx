import React, { useState, useEffect } from 'react';
import { Head } from '@inertiajs/react';
import { NavTab, ShowroomNavbar } from '@/components/showroom/ShowroomNavbar';
import { HomeSection } from '@/components/showroom/HomeSection';
import { ProductSection } from '@/components/showroom/ProductSection';
import { GallerySection } from '@/components/showroom/GallerySection';
import { AboutSection } from '@/components/showroom/AboutSection';
import { ShowroomFooter } from '@/components/showroom/ShowroomFooter';
import { MotorcycleDetailModal } from '@/components/showroom/MotorcycleDetailModal';
import { CreditCalculatorModal } from '@/components/showroom/CreditCalculatorModal';
import { BrandName, Motorcycle } from '@/data/motorcycle-data';

export default function Welcome() {
    const [activeTab, setActiveTab] = useState<NavTab>('HOME');
    const [productBrandFilter, setProductBrandFilter] = useState<BrandName | 'ALL'>('ALL');
    const [productCategoryFilter, setProductCategoryFilter] = useState<string>('ALL');

    const [selectedMotorcycle, setSelectedMotorcycle] = useState<Motorcycle | null>(null);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [isCreditCalcOpen, setIsCreditCalcOpen] = useState(false);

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

    const handleNavigateToProduct = (brandFilter: BrandName | 'ALL' = 'ALL', categoryFilter: string = 'ALL') => {
        setProductBrandFilter(brandFilter);
        setProductCategoryFilter(categoryFilter);
        setActiveTab('PRODUCT');
        window.history.pushState(null, '', '#product');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleOpenDetailModal = (motor: Motorcycle) => {
        setSelectedMotorcycle(motor);
        setIsDetailModalOpen(true);
    };

    return (
        <div className="min-h-screen bg-white text-[#0F172A] font-sans selection:bg-[#A31212] selection:text-white">
            <Head>
                <title>PT Global Padjajaran Otomotif - Dealer Resmi Multi-Brand</title>
                <meta
                    name="description"
                    content="Dealer resmi 8 brand sepeda motor konvensional dan listrik di Indonesia: Yamaha, Suzuki, Honda, Kawasaki, WMoto, SM Sport, Yadea, dan HTM."
                />
            </Head>

            <ShowroomNavbar
                activeTab={activeTab}
                onSelectTab={handleSelectTab}
                onOpenCreditCalc={() => setIsCreditCalcOpen(true)}
            />

            <main className="min-h-[calc(100vh-64px)] bg-white">
                {activeTab === 'HOME' && (
                    <HomeSection
                        onNavigateToProduct={handleNavigateToProduct}
                        onSelectMotorcycle={handleOpenDetailModal}
                        onOpenCreditCalc={() => setIsCreditCalcOpen(true)}
                    />
                )}

                {activeTab === 'PRODUCT' && (
                    <ProductSection
                        initialBrand={productBrandFilter}
                        initialCategory={productCategoryFilter}
                        onSelectMotorcycle={handleOpenDetailModal}
                    />
                )}

                {activeTab === 'GALLERY' && <GallerySection />}

                {activeTab === 'ABOUT US' && <AboutSection />}
            </main>

            <ShowroomFooter onSelectTab={handleSelectTab} />

            <MotorcycleDetailModal
                motorcycle={selectedMotorcycle}
                isOpen={isDetailModalOpen}
                onClose={() => setIsDetailModalOpen(false)}
            />

            <CreditCalculatorModal
                isOpen={isCreditCalcOpen}
                onClose={() => setIsCreditCalcOpen(false)}
            />
        </div>
    );
}
