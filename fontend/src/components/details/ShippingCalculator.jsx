import React from 'react';

const ShippingCalculator = ({ totalQty, unitPrice, shippingMethod, setShippingMethod, product }) => {
    // এডমিন সেটিংস থেকে আসা রেট এবং টেক্সট (product অবজেক্টে ব্যাকএন্ড থেকে আসছে)
    const airRate = product?.shippingRateAir || 700;
    const seaRate = product?.shippingRateSea || 400;
    const airText = product?.shippingTextAir || "12-15 Days Delivery";
    const seaText = product?.shippingTextSea || "45-60 Days Delivery";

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
                    <div className="text-[10px] font-bold text-gray-500 mt-1">{airText}</div>
                    {shippingMethod === 'air' && <div className="absolute top-2 right-2 w-2 h-2 bg-secondary rounded-full animate-pulse"></div>}
                </div>

                <div
                    onClick={() => setShippingMethod('sea')}
                    className={`relative p-4 rounded-xl border-2 cursor-pointer text-center transition-all duration-300 ${shippingMethod === 'sea' ? 'border-gray-800 bg-gray-50' : 'border-gray-100 bg-white hover:border-gray-200'
                        }`}
                >
                    <div className="text-2xl mb-1">🚢</div>
                    <div className={`text-sm font-black uppercase tracking-tight ${shippingMethod === 'sea' ? 'text-gray-800' : 'text-gray-700'}`}>By Sea</div>
                    <div className="text-[10px] font-bold text-gray-500 mt-1">{seaText}</div>
                    {shippingMethod === 'sea' && <div className="absolute top-2 right-2 w-2 h-2 bg-gray-800 rounded-full animate-pulse"></div>}
                </div>
            </div>

            {/* 📊 Price Breakdown */}
            <div className="border border-gray-100 rounded-xl p-4 mb-6 space-y-3 bg-gray-50/50 text-sm">
                <div className="flex justify-between items-center">
                    <span className="text-gray-500 font-medium uppercase text-[10px] tracking-widest">Quantity</span>
                    <span className="font-black text-gray-800">{totalQty} Units</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-500 font-medium uppercase text-[10px] tracking-widest">Subtotal</span>
                    <span className="font-black text-gray-800">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center bg-orange-50 p-2 rounded-lg border border-orange-100">
                    <span className="text-primary font-black uppercase text-[10px] tracking-widest">Pay Now (50%)</span>
                    <span className="font-black text-primary text-base">${payNow.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center px-2">
                    <span className="text-gray-500 font-medium uppercase text-[10px] tracking-widest">Delivery Pay</span>
                    <span className="font-black text-gray-800">${payLater.toFixed(2)} +</span>
                </div>
            </div>

            {/* 📦 Weight & Cost Info */}
            <div className="p-4 bg-white rounded-xl border border-dashed border-gray-300">
                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Est. Shipping Charge:</div>
                <div className="text-base font-black text-primary">
                    {shippingMethod === 'air' ? `$${(airRate / 120).toFixed(2)}` : `$${(seaRate / 120).toFixed(2)}`} / Kg
                </div>
                <p className="text-[9px] text-gray-400 mt-1">* Approx weight 1.00 Kg</p>
            </div>

            {/* ⚠️ English Disclaimer */}
            <div className="mt-6 p-4 bg-red-50 rounded-xl border border-red-100">
                <p className="text-[11px] leading-relaxed text-gray-600">
                    <strong className="text-red-600 uppercase font-black">Note:</strong> Final shipping cost will be confirmed by our team based on the actual weight in Bangladesh.
                </p>
            </div>
        </div>
    );
};

export default ShippingCalculator;