import React from 'react';

const PriceTiers = ({ tiers }) => {
    if (!tiers || tiers.length === 0) return null;

    return (
        <div className="flex flex-wrap gap-4 my-6">
            {tiers.map((tier, index) => (
                <div
                    key={index}
                    className="flex-1 min-w-[120px] p-4 rounded-2xl border-2 border-orange-50 bg-orange-50/30 text-center transition-all hover:shadow-md hover:bg-orange-50 group"
                >
                    <div className="text-2xl font-black text-primary leading-none group-hover:scale-110 transition-transform">
                        ${tier.priceUSD}
                    </div>
                    <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-2 border-t border-orange-100 pt-2">
                        ≥ {tier.min} Units
                    </div>
                </div>
            ))}
        </div>
    );
};

export default PriceTiers;