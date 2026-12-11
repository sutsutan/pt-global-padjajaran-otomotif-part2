import motorAssetsJson from './motor-assets.json';
import { getEncodedAssetUrl } from '@/config/assets';

export type BrandName = 
    | 'Yamaha'
    | 'Suzuki'
    | 'Honda'
    | 'Kawasaki'
    | 'WMoto'
    | 'SM Sport'
    | 'Yadea';

export type VehicleCategory = 
    | 'Matic'
    | 'Sport'
    | 'Electric'
    | 'Cruiser'
    | 'Adventure'
    | 'Underbone';

export interface Motorcycle {
    id: string;
    brand: BrandName;
    name: string;
    category: VehicleCategory;
    isElectric: boolean;
    tag: string;
    powertrain: string;
    power: string;
    torque: string;
    transmission: string;
    brakes: string;
    capacity: string;
    weight: string;
    topSpeed: string;
    warranty: string;
    colors: string[];
    featured: boolean;
    description: string;
    image: string | null;
    colorImages: Record<string, string | null>;
}

type RawMotorcycle = Omit<Motorcycle, 'image' | 'colorImages'>;

interface MotorAssetEntry {
    name: string;
    folder: string | null;
    defaultImage: string | null;
    colors: Record<string, string | null>;
}

const MOTOR_ASSETS = motorAssetsJson as Record<string, MotorAssetEntry>;

export interface BrandInfo {
    name: BrandName;
    country: string;
    tagline: string;
    category: string;
    badgeColor: string;
    logoUrl: string;
}

const BRAND_LOGO_FILES: Record<BrandName, string> = {
    Yamaha: 'yamaha.png',
    Suzuki: 'suzuki.png',
    Honda: 'honda.png',
    Kawasaki: 'kawasaki.png',
    WMoto: 'wmoto.png',
    'SM Sport': 'sm-sport.png',
    Yadea: 'yadea.png',
};

export const BRANDS: BrandInfo[] = ([
    {
        name: 'Yamaha',
        country: 'Jepang',
        tagline: 'Revs Your Heart',
        category: 'Maxi Scooter & Sport Heritage',
        badgeColor: 'border-blue-500/30 text-blue-400 bg-blue-500/10',
    },
    {
        name: 'Suzuki',
        country: 'Jepang',
        tagline: 'Way of Life',
        category: 'Sport DOHC & Urban Touring',
        badgeColor: 'border-cyan-500/30 text-cyan-400 bg-cyan-500/10',
    },
    {
        name: 'Honda',
        country: 'Jepang',
        tagline: 'The Power of Dreams',
        category: 'Premium Matic, Sport & EV',
        badgeColor: 'border-red-500/30 text-red-400 bg-red-500/10',
    },
    {
        name: 'Kawasaki',
        country: 'Jepang',
        tagline: 'Let the Good Times Roll',
        category: 'Multi-Cylinder Super Sport & Trail',
        badgeColor: 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10',
    },
    {
        name: 'WMoto',
        country: 'Global Mobility',
        tagline: 'Riding Passion Redefined',
        category: 'Touring Maxi & Streetfighter',
        badgeColor: 'border-amber-500/30 text-amber-400 bg-amber-500/10',
    },
    {
        name: 'SM Sport',
        country: 'Heritage & Modern',
        tagline: 'Authentic Classic Experience',
        category: 'V-Twin Cruiser & Classic Roadster',
        badgeColor: 'border-orange-500/30 text-orange-400 bg-orange-500/10',
    },
    {
        name: 'Yadea',
        country: 'Global EV Leader',
        tagline: 'Electrify Your Life',
        category: 'Smart Long-Range Electric Mobility',
        badgeColor: 'border-teal-500/30 text-teal-300 bg-teal-500/10',
    },
] as Omit<BrandInfo, 'logoUrl'>[]).map((brand) => ({
    ...brand,
    logoUrl: getEncodedAssetUrl('logo-brand-motor', BRAND_LOGO_FILES[brand.name]),
}));

const RAW_MOTORCYCLES: RawMotorcycle[] = [
    // ==================== YAMAHA ====================
    {
        id: 'yamaha-nmax-turbo',
        brand: 'Yamaha',
        name: 'NMAX Turbo 155 Tech MAX',
        category: 'Matic',
        isElectric: false,
        tag: 'Ready Stock',
        powertrain: '155cc Blue Core VVA + YECVT Electronic Control',
        power: '15.4 PS @ 8.000 rpm',
        torque: '14.2 Nm @ 6.500 rpm',
        transmission: 'YECVT Riding Mode (T-Mode & S-Mode)',
        brakes: 'Dual Channel ABS & Traction Control (TCS)',
        capacity: 'Tangki 7.1 Liter',
        weight: '135 kg',
        topSpeed: '125 km/h',
        warranty: 'Garansi Mesin 3 Tahun / 36.000 km',
        colors: ['Magma Black', 'Elixir Dark Silver', 'Ceramic White'],
        featured: true,
        description: 'Generasi terbaru skuter premium dengan transmisi elektronis canggih YECVT yang memberikan akselerasi turbo instan serta kenyamanan touring kelas utama.',
    },
    {
        id: 'yamaha-xsr-155',
        brand: 'Yamaha',
        name: 'XSR 155',
        category: 'Sport',
        isElectric: false,
        tag: 'Heritage Series',
        powertrain: '155cc Liquid-Cooled SOHC 4-Valves VVA',
        power: '19.3 PS @ 10.000 rpm',
        torque: '14.7 Nm @ 8.500 rpm',
        transmission: 'Manual 6-Percepatan with Assist & Slipper Clutch',
        brakes: 'Front & Rear Hydraulic Disc Brake',
        capacity: 'Tangki 10.4 Liter',
        weight: '134 kg',
        topSpeed: '130 km/h',
        warranty: 'Garansi Mesin 3 Tahun / 36.000 km',
        colors: ['Metallic Black Elegance', 'Matte Silver Premium', 'Matte Brown Authentic'],
        featured: true,
        description: 'Desain neo-retro abadi dipadukan dengan performa mesin modern VVA dan suspensi Up-Side Down kokoh untuk gaya berkendara berkarakter kuat.',
    },
    {
        id: 'yamaha-r15-connected',
        brand: 'Yamaha',
        name: 'YZF-R15 Connected',
        category: 'Sport',
        isElectric: false,
        tag: 'Track Ready',
        powertrain: '155cc LC4V VVA Assist & Slipper Clutch',
        power: '19.0 PS @ 10.000 rpm',
        torque: '14.7 Nm @ 8.500 rpm',
        transmission: 'Manual 6-Percepatan + Quick Shifter (Up)',
        brakes: 'Dual Channel ABS + Traction Control System',
        capacity: 'Tangki 11.0 Liter',
        weight: '140 kg',
        topSpeed: '140 km/h',
        warranty: 'Garansi Pabrikan Resmi 3 Tahun',
        colors: ['Blue', 'Black'],
        featured: false,
        description: 'Sensasi motorsport sejati dengan DNA R-Series, dilengkapi panel instrumen TFT display ganda serta teknologi Y-Connect terintegrasi smartphone.',
    },
    {
        id: 'yamaha-aerox-155',
        brand: 'Yamaha',
        name: 'Aerox 155 Connected/ABS',
        category: 'Matic',
        isElectric: false,
        tag: 'Super Sport Matic',
        powertrain: '155cc Blue Core Liquid-Cooled VVA',
        power: '15.4 PS @ 8.000 rpm',
        torque: '13.9 Nm @ 6.500 rpm',
        transmission: 'V-Belt Automatic',
        brakes: 'Front Wave Disc Brake + Smart Key System',
        capacity: 'Tangki 5.5 Liter',
        weight: '125 kg',
        topSpeed: '120 km/h',
        warranty: 'Garansi Resmi Yamaha Indonesia',
        colors: ['Metallic Black', 'Racing Red'],
        featured: false,
        description: 'Skuter beraura balap tajam dengan power-to-weight ratio terbaik di kelasnya untuk kelincahan bermanuver di lalu lintas perkotaan.',
    },

    // ==================== SUZUKI ====================
    {
        id: 'suzuki-vstrom-250sx',
        brand: 'Suzuki',
        name: 'V-Strom 250SX',
        category: 'Adventure',
        isElectric: false,
        tag: 'Dual Purpose Ready',
        powertrain: '249cc Single-Cylinder 4-Stroke 4-Valve SOHC SOCS',
        power: '26.5 PS @ 9.300 rpm',
        torque: '22.2 Nm @ 7.300 rpm',
        transmission: 'Manual 6-Speed Constant Mesh',
        brakes: 'Dual-Channel ABS with Bybre Calipers',
        capacity: 'Tangki 12.0 Liter',
        weight: '167 kg',
        topSpeed: '135 km/h',
        warranty: 'Garansi Mesin Suzuki 3 Tahun',
        colors: ['Met Sonomia Red', 'Champion Yellow', 'Glass Sparkle Black'],
        featured: true,
        description: 'Tunggangi petualangan tanpa batas dengan ground clearance 205mm, pendingin oli SOCS legendaris, dan posisi berkendara ergonomis jarak jauh.',
    },
    {
        id: 'suzuki-burgman-125ex',
        brand: 'Suzuki',
        name: 'Burgman Street 125EX',
        category: 'Matic',
        isElectric: false,
        tag: 'Luxury Commuter',
        powertrain: '125cc SEP-Alpha (Suzuki Eco Performance Alpha)',
        power: '8.6 PS @ 6.500 rpm',
        torque: '10.0 Nm @ 5.500 rpm',
        transmission: 'CVT Automatic + Engine Auto Stop-Start (EASS)',
        brakes: 'Combined Brake System (CBS)',
        capacity: 'Tangki 5.5 Liter (Efisiensi 56.8 km/L)',
        weight: '111 kg',
        topSpeed: '105 km/h',
        warranty: 'Garansi Resmi Suzuki 3 Tahun',
        colors: ['Metallic Matt Stellar Blue', 'Metallic Royal Bronze', 'Metallic Matt Black'],
        featured: false,
        description: 'Skuter elegan bertubuh bongsor dengan dek kaki lapang, bagasi 21.5 liter yang luas, dan teknologi silent starter berstandar Eropa.',
    },
    {
        id: 'suzuki-gsx-r150',
        brand: 'Suzuki',
        name: 'GSX-R150 Keyless Ignition System',
        category: 'Sport',
        isElectric: false,
        tag: 'High RPM DOHC',
        powertrain: '147.3cc Water-Cooled 4-Valve DOHC Single Cylinder',
        power: '19.17 PS @ 10.500 rpm',
        torque: '14.0 Nm @ 9.000 rpm',
        transmission: 'Manual 6-Percepatan',
        brakes: 'Petal Disc Brake Front & Rear',
        capacity: 'Tangki 11.0 Liter',
        weight: '131 kg',
        topSpeed: '145 km/h',
        warranty: 'Garansi Mesin 3 Tahun',
        colors: ['Titan Black', 'Brillian White - Met Triton Blue'],
        featured: false,
        description: 'Motor sport fairing teringan di kelasnya dengan karakter putaran atas dahsyat hingga 12.000 rpm dan fitur pengaman Keyless cerdas.',
    },

    // ==================== HONDA ====================
    {
        id: 'honda-cbr250rr-sp',
        brand: 'Honda',
        name: 'CBR250RR SP Quick Shifter',
        category: 'Sport',
        isElectric: false,
        tag: 'Pure Supersport',
        powertrain: '249.7cc Parallel-Twin DOHC 8-Valves Liquid-Cooled',
        power: '42.0 PS @ 13.000 rpm',
        torque: '25.0 Nm @ 11.000 rpm',
        transmission: 'Manual 6-Percepatan with Bidirectional Quick Shifter',
        brakes: 'Dual Channel ABS + Throttle-by-Wire 3 Riding Modes',
        capacity: 'Tangki 14.5 Liter',
        weight: '168 kg',
        topSpeed: '175 km/h',
        warranty: 'Garansi Mesin & Rangka Honda 5 Tahun',
        colors: ['Honda Racing Red', 'Honda Tricolor', 'Bravery Red Black'],
        featured: true,
        description: 'Mahakarya supersport 250cc twin-cylinder paling bertenaga di kelasnya dengan Throttle by Wire, suspensi inverted Showa SFF-BP, dan assist/slipper clutch.',
    },
    {
        id: 'honda-pcx-160-abs',
        brand: 'Honda',
        name: 'PCX 160 ABS Luxury',
        category: 'Matic',
        isElectric: false,
        tag: 'Best Seller',
        powertrain: '156.9cc 4-Katup eSP+ Liquid-Cooled PGM-FI',
        power: '16.0 PS @ 8.500 rpm',
        torque: '14.7 Nm @ 6.500 rpm',
        transmission: 'Otomatis V-Matic',
        brakes: 'Anti-Lock Braking System (ABS) + Honda Selectable Torque Control',
        capacity: 'Tangki 8.1 Liter (Bagasi 30 Liter)',
        weight: '132 kg',
        topSpeed: '118 km/h',
        warranty: 'Garansi Rangka 5 Tahun Tanpa Batas Jarak',
        colors: ['Phenomenal Matte Red', 'Phenomenal White', 'Phenomenal Matte Silver', 'Phenomenal Matte Black'],
        featured: false,
        description: 'Standar kemewahan skuter perkotaan dengan mesin 4-katup eSP+ halus bertenaga, sistem kontrol traksi HSTC, dan kompartemen bagasi super luas.',
    },
    {
        id: 'honda-em1-e-plus',
        brand: 'Honda',
        name: 'EM1 e: Plus EV Smart Scooter',
        category: 'Electric',
        isElectric: true,
        tag: 'Subsidi Pemerintah Ready',
        powertrain: 'Honda Mobile Power Pack e: (Lithium-Ion 50.26V 29.4Ah)',
        power: '1.7 kW In-Wheel Brushless Motor',
        torque: '90 Nm @ 25 rpm',
        transmission: 'Direct Drive Hub Motor (Econ & Standard Mode)',
        brakes: 'Front Hydraulic Disc + Combi Brake System (CBS)',
        capacity: 'Baterai Swappable MPP e: (Jangkauan 41.1 km per swap)',
        weight: '96 kg',
        topSpeed: '48 km/h (Standar Regulasi Perkotaan)',
        warranty: 'Garansi Baterai Honda 3 Tahun / 30.000 km',
        colors: ['Excellent Matte Silver', 'Innovative White', 'Smart Red'],
        featured: false,
        description: 'Solusi mobilitas hijau bebas emisi berstandar global Honda. Mengusung konsep baterai swap terstandarisasi yang praktis dan tahan banting dalam segala cuaca.',
    },

    // ==================== KAWASAKI ====================
    {
        id: 'kawasaki-zx25r-abs',
        brand: 'Kawasaki',
        name: 'Ninja ZX-25R ABS SE',
        category: 'Sport',
        isElectric: false,
        tag: 'In-Line 4 Screamer',
        powertrain: '249.8cc In-Line Four DOHC 16-Valves Water-Cooled',
        power: '51.0 PS @ 15.500 rpm (with Ram-Air)',
        torque: '22.9 Nm @ 14.500 rpm',
        transmission: '6-Percepatan + KQS (Kawasaki Quick Shifter Up/Down)',
        brakes: 'Radial Mount Monobloc Caliper + KTRC + ABS',
        capacity: 'Tangki 15.0 Liter',
        weight: '184 kg',
        topSpeed: '197 km/h',
        warranty: 'Garansi Resmi Kawasaki Motor Indonesia',
        colors: ['Candy Persimmon Red', 'Candy Plasma Blue'],
        featured: false,
        description: 'Satu-satunya monster 250cc 4-silinder segaris di Indonesia. Raungan knalpot melengking hingga 17.000 rpm dipadukan dengan sasis teralis berteknologi WorldSBK.',
    },
    {
        id: 'kawasaki-klx230-se',
        brand: 'Kawasaki',
        name: 'KLX230 SE Dual Purpose',
        category: 'Adventure',
        isElectric: false,
        tag: 'Off-Road Champion',
        powertrain: '233cc Air-Cooled 4-Stroke SOHC 2-Valve FI',
        power: '19.0 PS @ 7.600 rpm',
        torque: '19.8 Nm @ 6.100 rpm',
        transmission: 'Manual 6-Percepatan Return Shift',
        brakes: 'Petal Disc Front 240mm / Rear 220mm (Dual ABS)',
        capacity: 'Tangki 7.6 Liter',
        weight: '134 kg',
        topSpeed: '120 km/h',
        warranty: 'Garansi Resmi Kawasaki 1 Tahun',
        colors: ['Bright White'],
        featured: false,
        description: 'Motor trail sejati berdimensi proporsional dengan torsi bawah melimpah, suspensi up-side down tangguh, dan ban pacul siap melibas jalur terjal maupun aspal.',
    },
    {
        id: 'kawasaki-w175-black-style',
        brand: 'Kawasaki',
        name: 'W175 SE Black Style Retro',
        category: 'Cruiser',
        isElectric: false,
        tag: 'Authentic Classic',
        powertrain: '177cc 4-Stroke SOHC Single Cylinder',
        power: '13.0 PS @ 7.500 rpm',
        torque: '13.2 Nm @ 6.000 rpm',
        transmission: 'Manual 5-Percepatan',
        brakes: 'Front Disc 220mm / Rear Drum',
        capacity: 'Tangki 14.0 Liter',
        weight: '126 kg',
        topSpeed: '110 km/h',
        warranty: 'Garansi Resmi Kawasaki',
        colors: ['Metallic Spark Black'],
        featured: false,
        description: 'Ikon motor retro murni dengan siluet British classic, tangki bensin tetesan air mata, dan kesederhanaan mekanikal yang mudah dikustomisasi.',
    },

    // ==================== WMOTO ====================
    {
        id: 'wmoto-rt3-250',
        brand: 'WMoto',
        name: 'WMoto RT3',
        category: 'Matic',
        isElectric: false,
        tag: 'Grand Tourer',
        powertrain: '247cc DOHC 4-Katup Water-Cooled BOSCH EFI',
        power: '23.1 PS @ 8.000 rpm',
        torque: '22.5 Nm @ 6.500 rpm',
        transmission: 'CVT Belt Drive',
        brakes: 'BOSCH Dual-Channel ABS + Front 260mm Disc',
        capacity: 'Tangki 17.0 Liter (Jarak Tempuh >450 km)',
        weight: '194 kg',
        topSpeed: '135 km/h',
        warranty: 'Garansi Mesin Resmi 3 Tahun',
        colors: ['Blue', 'Gray', 'Red'],
        featured: false,
        description: 'Maxi skuter penjelajah sejati dengan kapasitas tangki raksasa 17 liter, windshield elektrik, keyless smart-fob, dan kenyamanan suspensi bertaraf kontinental.',
    },
    {
        id: 'wmoto-draco-250',
        brand: 'WMoto',
        name: 'WMoto Draco 250i',
        category: 'Sport',
        isElectric: false,
        tag: 'Aggressive Naked',
        powertrain: '249cc DOHC Single Cylinder Liquid-Cooled',
        power: '21.5 PS @ 8.500 rpm',
        torque: '21.0 Nm @ 6.500 rpm',
        transmission: 'Manual 6-Speed',
        brakes: 'Dual Channel ABS Cakram Depan Belakang',
        capacity: 'Tangki 13.5 Liter',
        weight: '158 kg',
        topSpeed: '130 km/h',
        warranty: 'Garansi Agen Tunggal Resmi 2 Tahun',
        colors: ['Obsidian Black', 'Cyber Neon Red'],
        featured: false,
        description: 'Tampilan telanjang berotot dengan lampu proyektor LED ganda, sasis teralis kokoh, dan akselerasi responsif untuk para petarung aspal urban.',
    },
    {
        id: 'wmoto-f15',
        brand: 'WMoto',
        name: 'WMoto F15',
        category: 'Underbone',
        isElectric: false,
        tag: 'Daily Commuter',
        powertrain: '149.2cc SOHC 4-Stroke Liquid Cooled',
        power: '10.5 PS @ 7.000 rpm',
        torque: '11.0 Nm @ 5.500 rpm',
        transmission: 'Manual 5-Percepatan Kopling Basah',
        brakes: 'Hydraulic Disc Brake Front & Rear',
        capacity: 'Tangki 4.5 Liter',
        weight: '118 kg',
        topSpeed: '115 km/h',
        warranty: 'Garansi Mesin Resmi 3 Tahun',
        colors: ['Turquoise', 'Gold', 'Blue'],
        featured: false,
        description: 'Bebek sport fungsional dengan efisiensi bahan bakar tinggi, posisi berkendara lincah, dan suku cadang yang terjangkau untuk kebutuhan harian.',
    },

    // ==================== SM SPORT ====================
    {
        id: 'sm-sport-v16',
        brand: 'SM Sport',
        name: 'SM Sport V16',
        category: 'Cruiser',
        isElectric: false,
        tag: 'Authentic V-Twin',
        powertrain: '249cc V-Twin 4-Stroke Air-Cooled EFI',
        power: '19.0 PS @ 8.000 rpm',
        torque: '19.0 Nm @ 6.000 rpm',
        transmission: 'Manual 5-Percepatan',
        brakes: 'Dual Channel ABS + Knalpot Dual Muffler Stainless',
        capacity: 'Tangki 14.0 Liter',
        weight: '165 kg',
        topSpeed: '120 km/h',
        warranty: 'Garansi Mesin & Garansi Showroom 3 Tahun',
        colors: ['Black', 'Silver'],
        featured: false,
        description: 'Cruiser sejati berkonfigurasi mesin V-Twin dengan dentuman suara berwibawa, setang rileks gaya Amerika, dan aksen kromium industrial berkelas tinggi.',
    },
    {
        id: 'sm-sport-sm3-400',
        brand: 'SM Sport',
        name: 'SM Sport SM3',
        category: 'Sport',
        isElectric: false,
        tag: 'Twin-Cylinder Roadster',
        powertrain: '378cc 8-Valves Liquid-Cooled Parallel Twin Delphi EFI',
        power: '36.2 PS @ 9.000 rpm',
        torque: '33.0 Nm @ 6.500 rpm',
        transmission: 'Manual 6-Percepatan',
        brakes: 'Dual Floating Front Disc ABS 300mm',
        capacity: 'Tangki 20.0 Liter',
        weight: '186 kg',
        topSpeed: '155 km/h',
        warranty: 'Garansi Resmi 3 Tahun / 30.000 km',
        colors: ['Green and Black'],
        featured: false,
        description: 'Roadster modern bervolume mesin 400cc dengan velg jari-jari tubeless, lampu bundar LED DRL, dan tangki berkapasitas masif 20 liter untuk perjalanan panjang.',
    },
    {
        id: 'sm-sport-e-classic',
        brand: 'SM Sport',
        name: 'SM Sport E-Classic',
        category: 'Electric',
        isElectric: true,
        tag: 'Vintage EV Icon',
        powertrain: '1200W DC Brushless Motor + 60V 26Ah Lithium Battery',
        power: '1.2 kW Continuous (Peak 2.0 kW)',
        torque: '45 Nm Instant Torque',
        transmission: 'Direct Belt Drive Silent Transmission',
        brakes: 'Hydraulic Disc Front & Rear CBS',
        capacity: 'Baterai Lithium Removable (Jarak Tempuh 75 km)',
        weight: '86 kg',
        topSpeed: '55 km/h',
        warranty: 'Garansi Baterai 2 Tahun + Dinamo 3 Tahun',
        colors: ['White','Yellow'],
        featured: false,
        description: 'Kombinasi romantis antara siluet bebek klasik tahun 1960-an dengan jantung penggerak listrik hening yang bebas polusi dan super ramah lingkungan.',
    },

    // ==================== YADEA ====================
    {
        id: 'yadea-keeness',
        brand: 'Yadea',
        name: 'Yadea Keeness Electric Naked Sport',
        category: 'Electric',
        isElectric: true,
        tag: 'Flagship EV Sport',
        powertrain: '10 kW Mid-Mounted Water-Cooled Motor + Dual Lithium 72V 32Ah',
        power: '13.6 PS (10.000W Peak)',
        torque: '280 Nm Wheel Torque (0-50 km/h dalam 2.5s)',
        transmission: 'Chain Drive Mid-Motor with Sport & Eco Modes',
        brakes: 'Dual Disc CBS with Kinetic Energy Recovery System (KERS)',
        capacity: 'Dual Removable Lithium Battery (Jangkauan 140 km)',
        weight: '115 kg',
        topSpeed: '100 km/h',
        warranty: 'Garansi Baterai & Motor Listrik 3 Tahun Resmi',
        colors: ['White'],
        featured: false,
        description: 'Motor sport listrik flagship dunia dengan tenaga instan dahsyat 280 Nm torsi roda, distribusi bobot 50:50 sempurna, dan akselerasi brutal tanpa suara bising.',
    },
    {
        id: 'yadea-e8s-pro',
        brand: 'Yadea',
        name: 'Yadea E8S Pro TTFAR 150km',
        category: 'Electric',
        isElectric: true,
        tag: 'Long-Range Champion',
        powertrain: 'TTFAR 3.0 Technology + 2000W Motor + 72V 38Ah Graphene Battery',
        power: '2.0 kW TTFAR High-Efficiency Hub Motor',
        torque: '120 Nm Instant Torque',
        transmission: 'Otomatis Electronic 2-Speed (Eco & Sport)',
        brakes: 'Front & Rear Disc Brakes with Regenerative Braking',
        capacity: 'Baterai Graphene TTFAR (Jarak Tempuh Hingga 150 km)',
        weight: '104 kg',
        topSpeed: '65 km/h',
        warranty: 'Garansi Baterai Graphene 2 Tahun Ganti Baru',
        colors: ['Blue'],
        featured: false,
        description: 'Juara jarak tempuh dengan teknologi baterai graphene eksklusif yang mampu menempuh hingga 150 km sekali cas, ideal untuk mobilitas komersial dan komuter aktif.',
    },
    {
        id: 'yadea-t9',
        brand: 'Yadea',
        name: 'Yadea T9 Smart Commuter EV',
        category: 'Electric',
        isElectric: true,
        tag: 'Subsidi Rp 7 Juta Terverifikasi',
        powertrain: '2000W TTFAR Motor + 72V 32Ah High-Density Battery',
        power: '2.0 kW High Torque Motor',
        torque: '105 Nm',
        transmission: 'Direct Hub Electric Drive',
        brakes: 'Front Disc 220mm / Rear Drum CBS',
        capacity: 'Jarak Tempuh 100 km per Pengisian Penuh',
        weight: '98 kg',
        topSpeed: '60 km/h',
        warranty: 'Garansi Komponen Utama 2 Tahun',
        colors: ['Red', 'Blue', 'Grey'],
        featured: false,
        description: 'Desain aerodinamis tajam berfitur pintar dengan lampu LED ganda ultra terang, panel instrumen digital jernih, dan biaya operasional hanya Rp 3.000 per 100 km.',
    },
];

export const MOTORCYCLES: Motorcycle[] = RAW_MOTORCYCLES.map((motor) => {
    const assetEntry = MOTOR_ASSETS[motor.id];
    const folder = assetEntry?.folder ?? null;
    const defaultImage =
        folder && assetEntry?.defaultImage
            ? getEncodedAssetUrl(folder, assetEntry.defaultImage)
            : null;

    const colorImages: Record<string, string | null> = {};
    for (const color of motor.colors) {
        const fileName = assetEntry?.colors?.[color] ?? null;
        colorImages[color] = folder && fileName ? getEncodedAssetUrl(folder, fileName) : null;
    }

    return {
        ...motor,
        image: defaultImage,
        colorImages,
    };
});
