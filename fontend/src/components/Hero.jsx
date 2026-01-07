import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

// Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const Hero = ({ onSearch }) => {
    const banners = [
        "https://img.alicdn.com/imgextra/i4/O1CN01S7uFEn1YmG3mD7B8C_!!6000000003102-0-tps-1200-400.jpg",
        "https://img.alicdn.com/imgextra/i2/O1CN01vB1pIu1YmG3mD7B8C_!!6000000003102-0-tps-1200-400.jpg",
        "https://img.alicdn.com/imgextra/i4/O1CN01fPrLp81Un9f6I8L8L_!!6000000002554-0-tps-1200-400.jpg"
    ];

    const categories = [
        "Men's Fashion", "Women's Fashion", "Gadgets", "Home Decor",
        "Shoes", "Bags", "Kids Jewelry", "Tools", "Watch"
    ];

    return (
        <div className="container" style={{ display: 'flex', gap: '20px', marginTop: '20px', height: '400px' }}>

            {/* Left Sidebar: Categories */}
            <div style={{ flex: 0.6, backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ backgroundColor: '#ff6a00', color: '#fff', padding: '15px 20px', fontWeight: 'bold', fontSize: '14px' }}>CATEGORIES</div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, overflowY: 'auto' }}>
                    {categories.map((cat, i) => (
                        <li
                            key={i}
                            onClick={() => onSearch(cat)} // ক্যাটাগরি সার্চ ট্রিগার
                            style={catLinkStyle}
                            onMouseEnter={(e) => e.target.style.backgroundColor = '#fff7f2'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                        >
                            {cat}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Right: Main Slider */}
            <div style={{ flex: 2, borderRadius: '8px', overflow: 'hidden', backgroundColor: '#eee' }}>
                <Swiper
                    spaceBetween={0}
                    centeredSlides={true}
                    autoplay={{ delay: 3000, disableOnInteraction: false }}
                    pagination={{ clickable: true }}
                    navigation={true}
                    modules={[Autoplay, Pagination, Navigation]}
                    style={{ height: '100%', width: '100%' }}
                >
                    {banners.map((url, i) => (
                        <SwiperSlide key={i}>
                            <img
                                src={url}
                                alt={`Banner ${i}`}
                                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
};

const catLinkStyle = {
    padding: '12px 20px',
    borderBottom: '1px solid #f4f4f4',
    fontSize: '14px',
    cursor: 'pointer',
    transition: '0.2s',
    color: '#444',
    fontWeight: '500'
};

export default Hero;