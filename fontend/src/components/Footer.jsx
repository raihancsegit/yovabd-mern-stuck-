import React, { useEffect, useState } from 'react';
import api from '../api/config';

const Footer = () => {
    const [settings, setSettings] = useState({});

    useEffect(() => {
        api.get('/settings').then(res => setSettings(res.data)).catch(err => console.log(err));
    }, []);

    return (
        <footer className="bg-[#1a1a1a] text-gray-400 pt-16 mt-16 border-t-4 border-primary">
            <div className="container grid grid-cols-1 md:grid-cols-3 gap-12 pb-12">
                <div className="space-y-5">
                    <h3 className="text-white text-2xl font-black tracking-tighter">Youva<span className="text-primary">BD</span></h3>
                    <p className="text-sm leading-relaxed">
                        Leading import aggregator for 1688 and Taobao in Bangladesh. Shop in USDT, receive in BDT.
                    </p>
                </div>

                <div>
                    <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-xs">Customer Service</h4>
                    <ul className="space-y-3 text-sm list-none p-0">
                        <li className="hover:text-primary cursor-pointer transition-colors">Shipping Info</li>
                        <li className="hover:text-primary cursor-pointer transition-colors">Return Policy</li>
                        <li className="hover:text-primary cursor-pointer transition-colors">Help Center</li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-xs">Quick Contact</h4>
                    <div className="space-y-4 text-sm">
                        <p className="flex items-center gap-3">
                            <span className="text-primary">📍</span> {settings.siteAddress || "Dhaka, Bangladesh"}
                        </p>
                        <p className="flex items-center gap-3">
                            <span className="text-primary">📞</span> {settings.contactPhone || "+880 1XXX XXXXXX"}
                        </p>
                        <p className="flex items-center gap-3">
                            <span className="text-primary">📧</span> {settings.contactEmail || "hello@youvabd.com"}
                        </p>
                    </div>
                </div>
            </div>

            <div className="bg-[#111] py-6 text-center text-[10px] font-bold text-zinc-600 border-t border-zinc-800 uppercase tracking-[0.2em]">
                © {new Date().getFullYear()} YOUVABD PLATFORM. POWERED BY 1688 API.
            </div>
        </footer>
    );
};

export default Footer;