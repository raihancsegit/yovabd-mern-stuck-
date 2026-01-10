import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-[#1a1a1a] text-gray-400 pt-16 mt-16 border-t-4 border-primary">
            <div className="container grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 px-4 md:px-0">

                {/* About Section */}
                <div className="space-y-5">
                    <h3 className="text-white text-2xl font-black tracking-tighter">
                        Youva<span className="text-primary">BD</span>
                    </h3>
                    <p className="text-sm leading-relaxed">
                        YouvaBD is your trusted partner for importing goods from China's biggest marketplaces. We provide a seamless experience with prices in USDT and real-time data tracking.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Customer Service</h4>
                    <ul className="space-y-3 text-sm list-none p-0">
                        <li className="hover:text-primary cursor-pointer transition-colors">Track Order</li>
                        <li className="hover:text-primary cursor-pointer transition-colors">Shipping Rates</li>
                        <li className="hover:text-primary cursor-pointer transition-colors">USDT Payment Guide</li>
                        <li className="hover:text-primary cursor-pointer transition-colors">Contact Support</li>
                    </ul>
                </div>

                {/* Contact Section */}
                <div>
                    <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Contact</h4>
                    <div className="space-y-4 text-sm">
                        <p className="flex items-center gap-3">
                            <span className="text-primary">📍</span> Dhaka Office: YouvaBD Tower, Banani
                        </p>
                        <p className="flex items-center gap-3">
                            <span className="text-primary">📞</span> +880 1XXX XXXXXX
                        </p>
                        <p className="flex items-center gap-3">
                            <span className="text-primary">📧</span> hello@youvabd.com
                        </p>
                    </div>
                </div>

            </div>

            {/* Bottom Bar */}
            <div className="bg-[#111] py-6 text-center text-[11px] md:text-xs font-medium border-t border-zinc-800">
                <p className="tracking-wide">
                    © {new Date().getFullYear()} YOUVABD PLATFORM. PRICES ARE CALCULATED IN USDT. ALL RIGHTS RESERVED.
                </p>
            </div>
        </footer>
    );
};

export default Footer;