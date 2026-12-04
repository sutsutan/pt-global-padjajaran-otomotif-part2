import React from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';

export const AboutSection: React.FC = () => {
    return (
        <div className="mx-auto max-w-7xl px-4 pt-8 pb-20 sm:px-6 lg:px-8">
            <div className="border-b border-slate-200 pb-6 mb-8">
                <p className="text-xs font-bold uppercase tracking-wider text-[#A31212]">
                    Profil Perusahaan
                </p>
                <h1 className="mt-1 font-heading text-3xl font-extrabold text-[#0F172A]">
                    Tentang Kami
                </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left: Profil & Kontak */}
                <div className="lg:col-span-7 space-y-5">
                    <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-4">
                        <h2 className="font-heading text-xl font-bold text-[#0F172A]">
                            PT Global Padjajaran Otomotif
                        </h2>
                        <div className="space-y-3 text-sm leading-relaxed text-slate-600">
                            <p>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt
                                ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                                ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            </p>
                            <p>
                                Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et
                                commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.
                                Integer in mauris eu nibh euismod gravida.
                            </p>
                            <p>
                                Duis sapien sem, aliquet nec, commodo eget, consequat quis, neque. Aliquam faucibus,
                                elit ut dictum aliquet, felis nisl adipiscing sapien, sed malesuada diam lacus eget erat.
                            </p>
                        </div>
                    </div>

                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 space-y-3 text-xs text-slate-700">
                        <div className="flex items-start gap-2.5">
                            <MapPin className="h-4 w-4 text-[#A31212] shrink-0 mt-0.5" />
                            <span>Kompleks Otomotif Padjajaran No. 88, Jawa Barat 16143</span>
                        </div>
                        <div className="flex items-start gap-2.5">
                            <Clock className="h-4 w-4 text-[#A31212] shrink-0 mt-0.5" />
                            <span>Senin – Sabtu: 08.00 – 18.00 WIB | Minggu: 09.00 – 16.00 WIB</span>
                        </div>
                        <div className="flex items-start gap-2.5">
                            <Phone className="h-4 w-4 text-[#A31212] shrink-0 mt-0.5" />
                            <span>(0251) 888-9900 / WhatsApp: +62 812-3456-7890</span>
                        </div>
                    </div>
                </div>

                {/* Right: Visi (Navy) & Misi (Red) */}
                <div className="lg:col-span-5 space-y-5">
                    <div className="rounded-lg bg-[#0F172A] p-6 text-white">
                        <h3 className="font-heading text-lg font-bold mb-2">
                            Visi Perusahaan
                        </h3>
                        <p className="text-sm text-slate-300 leading-relaxed">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus lacinia odio vitae
                            vestibulum vestibulum. Cras venenatis euismod malesuada. Nulla facilisi.
                        </p>
                    </div>

                    <div className="rounded-lg bg-[#A31212] p-6 text-white">
                        <h3 className="font-heading text-lg font-bold mb-3">
                            Misi Perusahaan
                        </h3>
                        <ul className="space-y-2.5 text-sm text-white/95">
                            <li>1. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                            <li>2. Ut enim ad minim veniam, quis nostrud exercitation ullamco.</li>
                            <li>3. Duis aute irure dolor in reprehenderit in voluptate velit.</li>
                            <li>4. Excepteur sint occaecat cupidatat non proident sunt in culpa.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};
