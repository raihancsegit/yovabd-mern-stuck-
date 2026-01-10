import React from 'react';

const SellerInfo = ({ vendor, score, location }) => {
    return (
        <div className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
            <h3 className="text-xl font-black text-primary flex items-center gap-2 mb-6">
                <span className="text-2xl">🏪</span> {vendor}
            </h3>

            <div className="space-y-4 text-sm font-medium text-gray-600">
                <div className="flex items-center justify-between py-2 border-b border-gray-50">
                    <span className="text-gray-400">Shop Trust Score</span>
                    <strong className="text-gray-800 font-black">{score} / 20</strong>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-50">
                    <span className="text-gray-400">Warehouse Location</span>
                    <strong className="text-gray-800 font-bold">{location}</strong>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-50">
                    <span className="text-gray-400">Verified Provider</span>
                    <strong className="text-secondary font-bold">Alibaba 1688 China</strong>
                </div>
            </div>

            <button className="w-full mt-6 py-3 bg-zinc-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-black transition-all active:scale-95 shadow-lg shadow-gray-200">
                Visit Store
            </button>
        </div>
    );
};

export default SellerInfo;