import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import api from '../api/config';

// Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const Hero = ({ onSearch }) => {
    const [banners, setBanners] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBanners = async () => {
            try {
                const res = await api.get('/banners');
                setBanners(res.data);
            } catch (err) {
                console.error("Failed to load banners:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchBanners();
    }, []);

    const categories = [
        "Men's Fashion", "Women's Fashion", "Gadgets", "Home Decor",
        "Shoes", "Bags", "Kids Jewelry", "Tools", "Watch"
    ];

    return (
        <div className="container flex flex-col md:flex-row gap-5 mt-5 h-auto md:h-[420px]">

            {/* Left Sidebar: Categories (Hidden on Mobile) */}
            <div className="hidden md:flex flex-col w-full md:w-1/4 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="bg-primary text-white px-5 py-4 font-bold text-sm tracking-wider uppercase">
                    Categories
                </div>
                <ul className="flex-1 overflow-y-auto list-none p-0 m-0">
                    {categories.map((cat, i) => (
                        <li
                            key={i}
                            onClick={() => onSearch(cat)}
                            className="px-6 py-3 text-[13px] font-semibold text-gray-600 hover:bg-orange-50 hover:text-primary border-b border-gray-50 cursor-pointer transition-all duration-200"
                        >
                            {cat}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Right: Dynamic Slider */}
            <div className="flex-1 rounded-xl overflow-hidden bg-zinc-900 shadow-lg h-[220px] md:h-full relative border border-gray-100">
                {loading ? (
                    <div className="h-full flex items-center justify-center text-white font-medium animate-pulse">
                        Loading Premium Offers...
                    </div>
                ) : (
                    <Swiper
                        spaceBetween={0}
                        centeredSlides={true}
                        autoplay={{ delay: 4000, disableOnInteraction: false }}
                        pagination={{ clickable: true }}
                        navigation={true}
                        modules={[Autoplay, Pagination, Navigation]}
                        className="h-full w-full"
                    >
                        {banners.length > 0 ? (
                            banners.map((banner, i) => (
                                <SwiperSlide key={i}>
                                    <a href={banner.link || "#"} className="block h-full w-full">
                                        <img
                                            src={banner.imageUrl}
                                            alt="Promotion Banner"
                                            className="w-full h-full object-cover"
                                            referrerPolicy="no-referrer"
                                        />
                                    </a>
                                </SwiperSlide>
                            ))
                        ) : (
                            <SwiperSlide>
                                <img
                                    src="https://via.placeholder.com/1200x400?text=Please+Upload+Banners+from+Admin"
                                    className="w-full h-full object-cover opacity-50"
                                />
                            </SwiperSlide>
                        )}
                    </Swiper>
                )}
            </div>
        </div>
    );
};

export default Hero;