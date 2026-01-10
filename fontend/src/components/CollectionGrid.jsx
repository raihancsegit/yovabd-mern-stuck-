import React from 'react';

const CollectionGrid = ({ onSearch }) => {
    const collections = [
        {
            title: "Shoes For All Occasions",
            items: [
                { name: "Sneakers", img: "https://cbu01.alicdn.com/img/ibank/O1CN01fD1P9l1wnGte6z9Ht_!!2563606352-0-cib.jpg" },
                { name: "Ladies Shoes", img: "https://cbu01.alicdn.com/img/ibank/2020/221/303/13533303122_1250262198.jpg" },
                { name: "Formal Shoes", img: "https://cbu01.alicdn.com/img/ibank/O1CN01p6Y5N21YrlRLB6oO5_!!2773693278-0-cib.jpg" },
                { name: "High Heels", img: "https://cbu01.alicdn.com/img/ibank/2019/335/503/10850305533_1688463943.jpg" }
            ]
        },
        {
            title: "Huge Collection Of Bags",
            items: [
                { name: "Purse", img: "https://cbu01.alicdn.com/img/ibank/O1CN017GHBxd1KExpn0EBje_!!3418581133-0-cib.jpg" },
                { name: "Hand Bags", img: "https://cbu01.alicdn.com/img/ibank/O1CN0171aJRg2NaR6Ro2tGr_!!2210365669979-0-cib.jpg" },
                { name: "Backpacks", img: "https://cbu01.alicdn.com/img/ibank/O1CN01asUwJx260OTe5xdz8_!!2201231607599-0-cib.jpg" },
                { name: "Wallet", img: "https://cbu01.alicdn.com/img/ibank/O1CN01yVnRvU1Zivjn758wO_!!3532373229-0-cib.jpg" }
            ]
        },
        {
            title: "Stylish Jewelry",
            items: [
                { name: "Necklace", img: "https://cbu01.alicdn.com/img/ibank/2019/271/589/10632985172_2028616664.jpg" },
                { name: "Earrings", img: "https://cbu01.alicdn.com/img/ibank/O1CN01xUCcEc2DOORE3chYZ_!!2209552748599-0-cib.jpg" },
                { name: "Rings", img: "https://cbu01.alicdn.com/img/ibank/O1CN01FIZfnN2DOORNUAubZ_!!2209552748599-0-cib.jpg" },
                { name: "Bracelets", img: "https://cbu01.alicdn.com/img/ibank/O1CN01Tm19LP2DOORHz6Yqp_!!2209552748599-0-cib.jpg" }
            ]
        },
        {
            title: "Unique Watches",
            items: [
                { name: "Mens Watch", img: "https://cbu01.alicdn.com/img/ibank/O1CN01SXZ3FJ2DOOlXd2Ppl_!!2209552748599-0-cib.jpg" },
                { name: "Women Watch", img: "https://cbu01.alicdn.com/img/ibank/O1CN01bLwTPq2DOOlXd6mOX_!!2209552748599-0-cib.jpg" },
                { name: "Smart Watch", img: "https://cbu01.alicdn.com/img/ibank/O1CN013ppFVk2DOOlW3HRFZ_!!2209552748599-0-cib.jpg" },
                { name: "Vintage Watch", img: "https://cbu01.alicdn.com/img/ibank/O1CN01MHk3Mq2DOORM5MjmM_!!2209552748599-0-cib.jpg" }
            ]
        }
    ];

    return (
        <div className="container mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {collections.map((col, i) => (
                <div key={i} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                    <h4 className="text-secondary text-base font-bold mb-5 border-l-4 border-primary pl-3 uppercase tracking-tight">
                        {col.title}
                    </h4>

                    <div className="grid grid-cols-2 gap-3">
                        {col.items.map(item => (
                            <div
                                key={item.name}
                                onClick={() => onSearch(item.name)}
                                className="flex flex-col items-center cursor-pointer p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200 group"
                            >
                                <div className="w-full h-24 bg-gray-50 rounded-lg overflow-hidden border border-gray-100 flex items-center justify-center">
                                    <img
                                        src={item.img}
                                        alt={item.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                        referrerPolicy="no-referrer"
                                    />
                                </div>
                                <span className="text-[11px] mt-2 text-gray-700 text-center font-semibold group-hover:text-primary transition-colors">
                                    {item.name}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default CollectionGrid;