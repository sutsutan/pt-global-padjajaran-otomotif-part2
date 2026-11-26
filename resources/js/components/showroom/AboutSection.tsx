import React from 'react';
import { Compass, Target, MapPin, Clock, Phone } from 'lucide-react';

export const AboutSection: React.FC = () => {
    return (
        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-8 pb-20 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-white/18 bg-slate-900/45 p-6 sm:p-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] backdrop-blur-md">
                
                {/* Header */}
                <div className="border-b border-white/10 pb-6 mb-8">
                    <span className="text-xs font-bold text-red-400 uppercase tracking-wider block mb-1">
                        Profil Perusahaan
                    </span>
                    <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
                        Tentang Kami
                    </h1>
                    <p className="text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
                        Mengenal lebih dekat dedikasi, nilai-nilai, dan standar layanan dealer resmi sepeda motor 
                        PT Global Padjajaran Otomotif.
                    </p>
                </div>

                {/* 2-Column Clean Frosted Glass Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    
                    {/* Left Column: Profil Perusahaan (Tentang Kami + 3 Paragraf Lorem Ipsum Rapi) */}
                    <div className="lg:col-span-7 space-y-6">
                        <div>
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                                PT Global Padjajaran Otomotif
                            </span>
                            <h2 className="font-heading text-2xl font-extrabold text-white leading-snug">
                                Melayani Pengendara Indonesia dengan Hangat, Jujur, dan Profesional
                            </h2>
                        </div>

                        {/* 3 Paragraf Lorem Ipsum Tertata Rapi */}
                        <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-300 font-medium">
                            <p>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt 
                                ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation 
                                ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit 
                                in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                            </p>
                            <p>
                                Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, 
                                est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida. 
                                Duis ac tellus et risus vulputate vehicula. Donec lobortis risus a elit. Etiam tempor. Ut ullamcorper, ligula 
                                eu tempor congue, eros est euismod turpis.
                            </p>
                            <p>
                                Duis sapien sem, aliquet nec, commodo eget, consequat quis, neque. Aliquam faucibus, elit ut dictum aliquet, 
                                felis nisl adipiscing sapien, sed malesuada diam lacus eget erat. Cras mollis scelerisque nunc. Nullam arcu. 
                                Aliquam consequat. Curabitur augue lorem, dapibus quis, laoreet et, pretium ac, nisi.
                            </p>
                        </div>

                        {/* Location & Hours Card (Frosted Glass) */}
                        <div className="rounded-2xl border border-white/15 bg-slate-900/50 backdrop-blur-md p-5 space-y-3 text-xs text-slate-200">
                            <div className="flex items-start gap-2.5">
                                <MapPin className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                                <div>
                                    <strong className="block text-white font-bold">Alamat Showroom Utama:</strong>
                                    <span>Kompleks Otomotif Padjajaran No. 88, Jawa Barat 16143</span>
                                </div>
                            </div>

                            <div className="flex items-start gap-2.5">
                                <Clock className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                                <div>
                                    <strong className="block text-white font-bold">Jam Buka:</strong>
                                    <span>Senin – Sabtu: 08.00 – 18.00 WIB | Minggu: 09.00 – 16.00 WIB</span>
                                </div>
                            </div>

                            <div className="flex items-start gap-2.5">
                                <Phone className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                                <div>
                                    <strong className="block text-white font-bold">Kontak Sales:</strong>
                                    <span>(0251) 888-9900 / WhatsApp: +62 812-3456-7890</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Visi & Misi dalam 2 Kartu Frosted Glass Berdampingan */}
                    <div className="lg:col-span-5 space-y-6">
                        
                        {/* Kartu Visi: Navy/White Frosted Glass */}
                        <div className="rounded-2xl border border-white/15 bg-slate-900/50 backdrop-blur-md p-6 shadow-md">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 border border-white/20 text-white shadow-md">
                                    <Compass className="h-5 w-5 text-red-400" />
                                </div>
                                <div>
                                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                                        Cita-Cita Kami
                                    </span>
                                    <h3 className="font-heading text-lg font-extrabold text-white">
                                        Visi Perusahaan
                                    </h3>
                                </div>
                            </div>

                            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus lacinia odio vitae vestibulum vestibulum. 
                                Cras venenatis euismod malesuada. Nulla facilisi. Proin vel ex quis sapien pretium lobortis eu ac arcu. 
                                Mauris sed imperdiet diam, at sodales tellus. Fusce gravida, ipsum et tempus finibus, lacus neque pretium libero.
                            </p>
                        </div>

                        {/* Kartu Misi: Racing Red Accent Frosted Glass */}
                        <div className="rounded-2xl border border-red-500/30 bg-red-950/30 backdrop-blur-md p-6 shadow-md">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-600 text-white shadow-md shadow-red-600/30 border border-red-500/40">
                                    <Target className="h-5 w-5" />
                                </div>
                                <div>
                                    <span className="text-[11px] font-bold text-red-400 uppercase tracking-wider block">
                                        Langkah Nyata
                                    </span>
                                    <h3 className="font-heading text-lg font-extrabold text-white">
                                        Misi Perusahaan
                                    </h3>
                                </div>
                            </div>

                            <ul className="space-y-3 text-xs sm:text-sm text-slate-300 font-medium">
                                <li className="flex items-start gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-red-300 border border-red-500/30 text-xs font-bold mt-0.5">
                                        1
                                    </span>
                                    <span className="leading-relaxed">
                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.
                                    </span>
                                </li>

                                <li className="flex items-start gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-red-300 border border-red-500/30 text-xs font-bold mt-0.5">
                                        2
                                    </span>
                                    <span className="leading-relaxed">
                                        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.
                                    </span>
                                </li>

                                <li className="flex items-start gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-red-300 border border-red-500/30 text-xs font-bold mt-0.5">
                                        3
                                    </span>
                                    <span className="leading-relaxed">
                                        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.
                                    </span>
                                </li>

                                <li className="flex items-start gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-red-300 border border-red-500/30 text-xs font-bold mt-0.5">
                                        4
                                    </span>
                                    <span className="leading-relaxed">
                                        Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia.
                                    </span>
                                </li>
                            </ul>
                        </div>

                    </div>

                </div>

            </div>
        </div>
    );
};
