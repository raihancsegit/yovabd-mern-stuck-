import React from 'react';

const ProductDesc = ({ html }) => {
    if (!html) {
        return (
            <div className="p-10 text-center text-gray-400 font-bold uppercase tracking-widest text-xs">
                No detailed description available.
            </div>
        );
    }

    return (
        <div className="w-full bg-white rounded-2xl overflow-x-hidden">
            {/* 
                নিচের ক্লাসের 'desc-container' আপনার index.css এ ডিফাইন করা আছে।
                টেলউইন্ড দিয়ে এর উইডথ এবং ছবি সেন্টারিং কন্ট্রোল করা হচ্ছে।
            */}
            <div
                className="desc-container prose max-w-none w-full mx-auto"
                dangerouslySetInnerHTML={{ __html: html }}
            />
        </div>
    );
};

export default ProductDesc;