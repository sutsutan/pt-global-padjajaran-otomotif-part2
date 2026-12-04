export interface GalleryItem {
    id: string;
    title: string;
    subtitle: string;
    category: 'Showroom' | 'Serah Terima' | 'Test Ride' | 'Fasilitas';
    aspectRatio: '16:9' | '4:5' | '1:1' | '21:9';
    colSpan: string;
    locationBadge: string;
    description: string;
    date: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
    {
        id: 'gallery-01',
        title: 'Area Showroom Utama Multi-Brand',
        subtitle: 'Lantai Utama Showroom',
        category: 'Showroom',
        aspectRatio: '16:9',
        colSpan: 'col-span-1 md:col-span-2 lg:col-span-2',
        locationBadge: 'Lantai 1 Showroom',
        description: 'Area pamer utama dengan pencahayaan bersih, memajang 20+ unit motor sport dan maxi scooter terfavorit dari Yamaha, Suzuki, Honda, dan Kawasaki.',
        date: 'November 2025',
    },
    {
        id: 'gallery-02',
        title: 'Serah Terima Unit Kawasaki Ninja ZX-25R',
        subtitle: 'Prosesi Penyerahan Unit',
        category: 'Serah Terima',
        aspectRatio: '4:5',
        colSpan: 'col-span-1 md:col-span-1 lg:col-span-1',
        locationBadge: 'Area Delivery',
        description: 'Prosesi penyerahan unit lengkap dengan dokumen kendaraan, sertifikat keaslian, dan kelengkapan resmi dari pabrikan.',
        date: 'Oktober 2025',
    },
    {
        id: 'gallery-03',
        title: 'Stasiun Pengisian & Cek Baterai EV',
        subtitle: 'Layanan Yadea & HTM',
        category: 'Fasilitas',
        aspectRatio: '1:1',
        colSpan: 'col-span-1 md:col-span-1 lg:col-span-1',
        locationBadge: 'Stasiun EV',
        description: 'Stasiun pengisian cepat dan pengecekan kesehatan baterai khusus kendaraan listrik Yadea dan HTM untuk seluruh pelanggan.',
        date: 'November 2025',
    },
    {
        id: 'gallery-04',
        title: 'Lintasan Uji Coba Test Ride',
        subtitle: 'Sirkuit Uji Coba Konsumen',
        category: 'Test Ride',
        aspectRatio: '16:9',
        colSpan: 'col-span-1 md:col-span-2 lg:col-span-2',
        locationBadge: 'Area Test Ride 120m',
        description: 'Lintasan tertutup sepanjang 120 meter di area showroom untuk mencoba langsung akselerasi dan kenyamanan berkendara sebelum membeli.',
        date: 'September 2025',
    },
    {
        id: 'gallery-05',
        title: 'Serah Terima Armada Niaga HTM G1 EV',
        subtitle: 'Pengiriman Mitra Logistik',
        category: 'Serah Terima',
        aspectRatio: '16:9',
        colSpan: 'col-span-1 md:col-span-1 lg:col-span-1',
        locationBadge: 'Area Pengiriman Fleet',
        description: 'Pengiriman 15 unit motor listrik niaga HTM G1 kepada mitra ekspedisi regional lengkap dengan boks kargo bersertifikat.',
        date: 'Oktober 2025',
    },
    {
        id: 'gallery-06',
        title: 'Lounge Konsultasi & Pembiayaan',
        subtitle: 'Ruang Diskusi Konsumen',
        category: 'Fasilitas',
        aspectRatio: '1:1',
        colSpan: 'col-span-1 md:col-span-1 lg:col-span-1',
        locationBadge: 'Lounge Konsultasi',
        description: 'Ruang tunggu nyaman di mana konsumen dapat berkonsultasi santai mengenai simulasi kredit transparan bersama tim finance.',
        date: 'November 2025',
    },
    {
        id: 'gallery-07',
        title: 'Bengkel Purna Jual & Suku Cadang Asli',
        subtitle: 'Servis Resmi 8 Brand',
        category: 'Fasilitas',
        aspectRatio: '21:9',
        colSpan: 'col-span-1 md:col-span-2 lg:col-span-3',
        locationBadge: 'Bengkel Resmi',
        description: 'Delapan stall servis terstandarisasi dengan peralatan diagnostik multi-brand dan stok suku cadang asli bergaransi.',
        date: 'November 2025',
    },
    {
        id: 'gallery-08',
        title: 'Serah Terima SM Sport V16 Cruiser Klasik',
        subtitle: 'Dokumentasi Pelanggan',
        category: 'Serah Terima',
        aspectRatio: '4:5',
        colSpan: 'col-span-1 md:col-span-1 lg:col-span-1',
        locationBadge: 'Area Cruiser & Retro',
        description: 'Serah terima unit cruiser retro SM Sport V16 kepada pemilik baru, siap menemani perjalanan santai maupun touring.',
        date: 'Agustus 2025',
    },
    {
        id: 'gallery-09',
        title: 'Pemeriksaan 45 Titik Sebelum Kirim (PDI)',
        subtitle: 'Kontrol Kualitas Unit Baru',
        category: 'Fasilitas',
        aspectRatio: '16:9',
        colSpan: 'col-span-1 md:col-span-2 lg:col-span-2',
        locationBadge: 'Area Inspeksi QC',
        description: 'Setiap unit melewati 45 poin pengecekan mekanikal dan kelistrikan sebelum dikirim dengan aman ke alamat konsumen.',
        date: 'Oktober 2025',
    },
];
