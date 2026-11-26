export interface GalleryItem {
    id: string;
    title: string;
    subtitle: string;
    category: 'Showroom' | 'Serah Terima' | 'Test Ride' | 'Fasilitas';
    aspectRatio: '16:9' | '4:5' | '1:1' | '21:9';
    colSpan: string; // for responsive bento grid
    rowSpan?: string;
    locationBadge: string;
    description: string;
    date: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
    {
        id: 'gallery-01',
        title: 'Main Showroom Floor & Multi-Brand Atelier',
        subtitle: 'Showroom Interior // Ground Floor Main Stage',
        category: 'Showroom',
        aspectRatio: '16:9',
        colSpan: 'col-span-1 md:col-span-2 lg:col-span-2',
        locationBadge: 'ZONE A // ATELIER',
        description: 'Area pamer utama dengan pencahayaan museum terkontrol, memajang 20+ unit motor sport dan maxi scooter terfavorit dari Yamaha, Suzuki, Honda, dan Kawasaki.',
        date: 'November 2025',
    },
    {
        id: 'gallery-02',
        title: 'Serah Terima Unit Kawasaki Ninja ZX-25R',
        subtitle: 'VIP Handover Ceremony // Konsumen Eksekutif',
        category: 'Serah Terima',
        aspectRatio: '4:5',
        colSpan: 'col-span-1 md:col-span-1 lg:col-span-1',
        locationBadge: 'DELIVERY BAY 01',
        description: 'Prosesi penyerahan unit eksklusif lengkap dengan dokumentasi plat nomor sementara, sertifikat keaslian, dan unboxing kelengkapan apparel resmi.',
        date: 'Oktober 2025',
    },
    {
        id: 'gallery-03',
        title: 'EV Fast-Charging & Diagnostic Station',
        subtitle: 'Fasilitas Terpadu // Yadea & HTM Power Hub',
        category: 'Fasilitas',
        aspectRatio: '1:1',
        colSpan: 'col-span-1 md:col-span-1 lg:col-span-1',
        locationBadge: 'STATION 03 // EV HUB',
        description: 'Stasiun pengisian cepat dan pengecekan kesehatan sel baterai digital khusus lini kendaraan listrik Yadea dan HTM untuk seluruh pelanggan.',
        date: 'November 2025',
    },
    {
        id: 'gallery-04',
        title: 'Dedicated Test Ride Course & Handling Arena',
        subtitle: 'Sirkuit Uji Coba Privat // Konsumen Terdaftar',
        category: 'Test Ride',
        aspectRatio: '16:9',
        colSpan: 'col-span-1 md:col-span-2 lg:col-span-2',
        locationBadge: 'TEST TRACK 120M',
        description: 'Lintasan tertutup seluas 120 meter di area belakang showroom untuk merasakan langsung torsi instan motor listrik dan handling presisi motor konvensional sebelum membeli.',
        date: 'September 2025',
    },
    {
        id: 'gallery-05',
        title: 'Serah Terima Armada Armada Niaga HTM G1 EV',
        subtitle: 'Fleet Commercial Handover // Mitra Logistik',
        category: 'Serah Terima',
        aspectRatio: '16:9',
        colSpan: 'col-span-1 md:col-span-1 lg:col-span-1',
        locationBadge: 'LOGISTICS GATE 2',
        description: 'Pengiriman 15 unit motor listrik niaga HTM G1 Heavy-Duty kepada mitra ekspedisi regional dengan instalasi boks kargo kustom bersertifikat.',
        date: 'Oktober 2025',
    },
    {
        id: 'gallery-06',
        title: 'VIP Consultation Lounge & Finance Center',
        subtitle: 'Lounge Diskusi & Simulasi Pembiayaan',
        category: 'Fasilitas',
        aspectRatio: '1:1',
        colSpan: 'col-span-1 md:col-span-1 lg:col-span-1',
        locationBadge: 'MEZZANINE LOUNGE',
        description: 'Ruang tunggu berkonsep kedai kopi specialty di mana konsumen dapat berkonsultasi santai mengenai simulasi kredit transparan bersama konsultan perbankan terpercaya.',
        date: 'November 2025',
    },
    {
        id: 'gallery-07',
        title: 'Bengkel Purna Jual & Suku Cadang Asli Terpadu',
        subtitle: 'Authorized 8-Brand Service Atelier & Tools',
        category: 'Fasilitas',
        aspectRatio: '21:9',
        colSpan: 'col-span-1 md:col-span-2 lg:col-span-3',
        locationBadge: 'SERVICE BAY 1-8',
        description: 'Delapan pit servis terstandarisasi dengan peralatan komputer diagnostik OBD multi-brand dan rak penyimpanan ratusan komponen suku cadang fast-moving terjamin keasliannya.',
        date: 'November 2025',
    },
    {
        id: 'gallery-08',
        title: 'Serah Terima SM Sport V16 Cruiser Klasik',
        subtitle: 'Customer Milestone // Komunitas Bikers',
        category: 'Serah Terima',
        aspectRatio: '4:5',
        colSpan: 'col-span-1 md:col-span-1 lg:col-span-1',
        locationBadge: 'RETRO CORNER',
        description: 'Momen kebanggaan serah terima unit V-Twin cruiser retro SM Sport V16 kepada pemilik baru, siap meramaikan touring akhir pekan Jawa Barat.',
        date: 'Agustus 2025',
    },
    {
        id: 'gallery-09',
        title: 'PDI (Pre-Delivery Inspection) Strict Protocol',
        subtitle: 'Inspeksi 45 Titik Kelayakan Sebelum Kirim',
        category: 'Fasilitas',
        aspectRatio: '16:9',
        colSpan: 'col-span-1 md:col-span-2 lg:col-span-2',
        locationBadge: 'QC INSPECTION DECK',
        description: 'Setiap unit melewati 45 poin pengecekan mekanikal, kelistrikan, tekanan ban, dan detailing body sebelum dikirim menggunakan truk towing tertutup ke alamat konsumen.',
        date: 'Oktober 2025',
    },
];
