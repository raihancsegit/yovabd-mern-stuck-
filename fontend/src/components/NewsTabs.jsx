import React, { useState } from 'react';

const NewsTabs = () => {
    const [active, setActive] = useState('Latest');
    const tabs = ['Latest', 'Offer', 'Shipment', 'Collaboration', 'Event', 'Guideline', 'Review'];

    const tabData = {
        'Latest': [
            { id: 1, title: 'Happy New Year Offer 2025', date: '01/01/2025', img: 'https://cbu01.alicdn.com/img/ibank/O1CN01fD1P9l1wnGte6z9Ht_!!2563606352-0-cib.jpg' },
            { id: 2, title: 'How to recognize a real importer?', date: '28/12/2024', img: 'https://cbu01.alicdn.com/img/ibank/O1CN0171aJRg2NaR6Ro2tGr_!!2210365669979-0-cib.jpg' },
            { id: 3, title: 'SkyBuy Official Sponsorship', date: '25/12/2024', img: 'https://cbu01.alicdn.com/img/ibank/O1CN01p6Y5N21YrlRLB6oO5_!!2773693278-0-cib.jpg' }
        ],
        'Offer': [
            { id: 4, title: 'Big Sale: 50% Off on Gadgets', date: '20/12/2024', img: 'https://cbu01.alicdn.com/img/ibank/O1CN013ppFVk2DOOlW3HRFZ_!!2209552748599-0-cib.jpg' }
        ],
        'Shipment': [
            { id: 5, title: 'Our Weekly Sea Shipment Arrived', date: '15/12/2024', img: 'https://cbu01.alicdn.com/img/ibank/O1CN01asUwJx260OTe5xdz8_!!2201231607599-0-cib.jpg' }
        ],
    };

    const activeItems = tabData[active] || tabData['Latest'];

    return (
        <div className="container mt-16 px-4 md:px-0">

            {/* --- Tab Navigation --- */}
            <div className="flex gap-3 overflow-x-auto pb-5 scrollbar-hide no-scrollbar">
                {tabs.map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActive(tab)}
                        className={`px-6 py-2.5 rounded-full cursor-pointer font-bold text-sm whitespace-nowrap transition-all duration-300 border ${active === tab
                                ? 'bg-secondary text-white border-secondary shadow-lg shadow-cyan-900/20'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-secondary hover:text-secondary'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* --- News Cards Grid --- */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {activeItems.map((item) => (
                    <div key={item.id} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer">

                        {/* Image Section */}
                        <div className="relative h-44 overflow-hidden">
                            <img
                                src={item.img}
                                alt={item.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                referrerPolicy="no-referrer"
                            />
                            {/* Play Icon Overlay */}
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                                <div className="w-12 h-12 bg-secondary/90 text-white rounded-full flex items-center justify-center text-xl shadow-lg transform group-hover:scale-110 transition-transform">
                                    ▶
                                </div>
                            </div>
                        </div>

                        {/* Text Info */}
                        <div className="p-4">
                            <h4 className="text-sm font-bold text-gray-800 leading-snug h-10 overflow-hidden line-clamp-2 mb-2 group-hover:text-secondary transition-colors">
                                {item.title}
                            </h4>
                            <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                                {item.date}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default NewsTabs;