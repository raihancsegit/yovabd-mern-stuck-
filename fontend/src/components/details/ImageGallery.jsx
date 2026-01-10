import { useState, useEffect } from 'react';

const ImageGallery = ({ mainPic, pictures }) => {
    const [activeImg, setActiveImg] = useState(mainPic);

    useEffect(() => {
        if (mainPic) setActiveImg(mainPic);
    }, [mainPic]);

    if (!mainPic) return null;

    return (
        <div className="w-full flex flex-col gap-4">
            {/* মেইন ইমেজ ডিসপ্লে */}
            <div className="w-full aspect-square rounded-2xl border border-gray-100 overflow-hidden bg-white shadow-sm relative group">
                <img
                    src={activeImg}
                    alt="Main Product"
                    className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                />
            </div>

            {/* থাম্বনেইল গ্যালারি (হরাইজন্টাল স্ক্রল) */}
            <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar scroll-smooth">
                {pictures && pictures.length > 0 ? (
                    pictures.map((img, i) => (
                        <div
                            key={i}
                            onClick={() => setActiveImg(img.Url)}
                            className={`min-w-[70px] h-[70px] rounded-xl overflow-hidden cursor-pointer border-2 transition-all duration-200 p-0.5 bg-white shadow-sm ${activeImg === img.Url
                                ? 'border-primary ring-2 ring-orange-100'
                                : 'border-gray-100 hover:border-orange-200'
                                }`}
                        >
                            <img
                                src={img.Url}
                                alt={`thumb-${i}`}
                                className="w-full h-full object-cover rounded-lg"
                                referrerPolicy="no-referrer"
                            />
                        </div>
                    ))
                ) : (
                    <div className="w-16 h-16 rounded-xl border-2 border-primary p-0.5">
                        <img src={mainPic} className="w-full h-full object-cover rounded-lg" alt="" referrerPolicy="no-referrer" />
                    </div>
                )}
            </div>
        </div>
    );
};

export default ImageGallery;