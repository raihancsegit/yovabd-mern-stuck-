import React from 'react';

const ShippingCalculator = ({ totalQty, unitPrice, shippingMethod, setShippingMethod }) => {
    const price = parseFloat(unitPrice) || 0;
    const totalPrice = totalQty * price;
    const payNow = totalPrice * 0.5; // 50% Advance
    const payLater = totalPrice * 0.5; // 50% on Delivery

    return (
        <div className="bg-white rounded-2xl">
            {/* ✈️ Premium Shipping Selection */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div
                    onClick={() => setShippingMethod('air')}
                    className={`relative p-4 rounded-xl border-2 cursor-pointer text-center transition-all duration-300 ${shippingMethod === 'air' ? 'border-secondary bg-cyan-50' : 'border-gray-100 bg-white hover:border-gray-200'
                        }`}
                >
                    <div className="text-2xl mb-1">✈️</div>
                    <div className={`text-sm font-black uppercase tracking-tight ${shippingMethod === 'air' ? 'text-secondary' : 'text-gray-700'}`}>By Air</div>
                    <div className="text-[10px] font-bold text-gray-500 mt-1">$6.00 - $10.00 / Kg</div>
                    {shippingMethod === 'air' && <div className="absolute top-2 right-2 w-2 h-2 bg-secondary rounded-full shadow-sm animate-pulse"></div>}
                </div>

                <div
                    onClick={() => setShippingMethod('sea')}
                    className={`relative p-4 rounded-xl border-2 cursor-pointer text-center transition-all duration-300 ${shippingMethod === 'sea' ? 'border-gray-800 bg-gray-50' : 'border-gray-100 bg-white hover:border-gray-200'
                        }`}
                >
                    <div className="text-2xl mb-1">🚢</div>
                    <div className={`text-sm font-black uppercase tracking-tight ${shippingMethod === 'sea' ? 'text-gray-800' : 'text-gray-700'}`}>By Sea</div>
                    <div className="text-[10px] font-bold text-gray-500 mt-1">$1.50 - $3.50 / Kg</div>
                    {shippingMethod === 'sea' && <div className="absolute top-2 right-2 w-2 h-2 bg-gray-800 rounded-full shadow-sm animate-pulse"></div>}
                </div>
            </div>

            {/* 📊 Price Breakdown Table */}
            <div className="border border-gray-100 rounded-xl p-4 mb-6 space-y-3 bg-gray-50/50">
                <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500 font-medium uppercase text-[11px] tracking-widest">Quantity</span>
                    <span className="font-black text-gray-800">{totalQty} Units</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500 font-medium uppercase text-[11px] tracking-widest">Product Total</span>
                    <span className="font-black text-gray-800">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-sm bg-orange-50 p-2 rounded-lg border border-orange-100">
                    <span className="text-primary font-black uppercase text-[11px] tracking-widest">Pay Now (50%)</span>
                    <span className="font-black text-primary text-base">${payNow.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-sm px-2">
                    <span className="text-gray-500 font-medium uppercase text-[11px] tracking-widest">On Delivery (50%)</span>
                    <span className="font-black text-gray-800">${payLater.toFixed(2)} +</span>
                </div>
            </div>

            {/* 📦 Weight & Cost Summary */}
            <div className="p-4 bg-white rounded-xl border border-dashed border-gray-300">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Est. Weight:</span>
                    <span className="text-sm font-black text-gray-700">~ 1.00 Kg</span>
                </div>
                <div className="text-xs font-black text-gray-800 uppercase tracking-tighter">Shipping Charge:</div>
                <div className="text-lg font-black text-primary mt-1">
                    {shippingMethod === 'air' ? '$6.00 - $10.00 / Kg' : '$1.50 - $3.50 / Kg'}
                </div>
            </div>

            {/* ⚠️ English Disclaimer */}
            <div className="mt-6 p-4 bg-red-50 rounded-xl border border-red-100">
                <p className="text-[11px] leading-relaxed text-gray-600">
                    <strong className="text-red-600 uppercase font-black">Note:</strong> Our representative will contact you after order placement to confirm the final shipping cost and verify shipping eligibility.
                </p>
                <p className="text-[10px] leading-relaxed text-red-500 mt-2 italic font-medium">
                    *** Mentioned weight is an estimate. Actual shipping will be calculated after arrival at Bangladesh warehouse.
                </p>
            </div>
        </div>
    );
};

export default ShippingCalculator;