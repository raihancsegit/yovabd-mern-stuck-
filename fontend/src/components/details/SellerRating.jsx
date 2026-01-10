import React from 'react';

const SellerRating = ({ vendor, score }) => {
    // ২০ এ স্কোর ধরলে পারসেন্টেজ বের করা
    const percentage = Math.min(100, Math.max(0, (score / 20) * 100));
    const circumference = 2 * Math.PI * 35; // r=35 অনুযায়ী পরিধি

    return (
        <div className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-white border border-gray-100 rounded-3xl shadow-sm mb-6 transition-hover hover:shadow-md">

            {/* Circular Progress Bar Section */}
            <div className="relative flex items-center justify-center">
                <svg width="90" height="90" className="transform -rotate-90">
                    {/* Background Circle */}
                    <circle
                        cx="45" cy="45" r="35"
                        stroke="currentColor" strokeWidth="6"
                        fill="transparent" className="text-gray-100"
                    />
                    {/* Progress Circle */}
                    <circle
                        cx="45" cy="45" r="35"
                        stroke="currentColor" strokeWidth="6"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={circumference - (percentage / 100) * circumference}
                        strokeLinecap="round"
                        className="text-primary transition-all duration-1000 ease-out"
                    />
                </svg>
                <div className="absolute flex flex-col items-center">
                    <span className="text-lg font-black text-gray-800">{Math.round(percentage)}%</span>
                </div>
            </div>

            {/* Seller Text Info */}
            <div className="flex-1 text-center sm:text-left">
                <h4 className="text-sm font-black text-gray-400 uppercase tracking-widest">Global Supplier</h4>
                <h2 className="text-lg font-bold text-gray-800 mt-1">{vendor}</h2>
                <div className="flex items-center justify-center sm:justify-start gap-1 mt-2 text-yellow-500 font-bold">
                    <span>⭐⭐⭐⭐⭐</span>
                    <span className="text-xs text-gray-400 ml-2">5/5 Verified</span>
                </div>
            </div>

            {/* Visit Button */}
            <button className="w-full sm:w-auto px-8 py-3 bg-secondary text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-opacity-90 shadow-lg shadow-cyan-900/10 transition-all active:scale-95">
                Visit Store
            </button>
        </div>
    );
};

export default SellerRating;