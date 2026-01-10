import React from 'react';

const PaymentMethods = ({ selected, onChange }) => {
    const methods = [
        {
            id: 'card',
            title: 'Credit / Debit Card',
            icon: '💳',
            desc: 'Pay securely using your Visa, Mastercard, or American Express. All payments are encrypted and secure.',
            fields: (
                <div className="bg-gray-50 p-4 rounded-xl space-y-3 mt-4 border border-gray-100 shadow-inner">
                    <div className="space-y-1">
                        <label className="text-[10px] font-black text-gray-400 uppercase ml-1">Card Number</label>
                        <input
                            type="text"
                            placeholder="XXXX XXXX XXXX XXXX"
                            className="w-full p-3 bg-white border border-gray-200 rounded-lg outline-none focus:border-primary focus:ring-2 focus:ring-orange-50 transition-all text-sm font-medium"
                        />
                    </div>
                    <div className="flex gap-3">
                        <div className="flex-1 space-y-1">
                            <label className="text-[10px] font-black text-gray-400 uppercase ml-1">Expiry Date</label>
                            <input type="text" placeholder="MM/YY" className="w-full p-3 bg-white border border-gray-200 rounded-lg outline-none focus:border-primary text-sm" />
                        </div>
                        <div className="flex-1 space-y-1">
                            <label className="text-[10px] font-black text-gray-400 uppercase ml-1">CVV / CVC</label>
                            <input type="password" placeholder="***" className="w-full p-3 bg-white border border-gray-200 rounded-lg outline-none focus:border-primary text-sm" />
                        </div>
                    </div>
                </div>
            )
        },
        {
            id: 'usdt',
            title: 'USDT (TRC20)',
            icon: '🪙',
            desc: 'Transfer the total amount to our TRC20 wallet address. Please provide the transaction hash for verification.',
            fields: (
                <div className="bg-gray-900 p-5 rounded-xl space-y-4 mt-4 shadow-lg border-l-4 border-primary">
                    <div className="flex justify-between items-center">
                        <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Our USDT Address</span>
                        <span className="text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded font-bold uppercase">TRC20 Only</span>
                    </div>
                    <div className="bg-black/30 p-3 rounded-lg border border-zinc-800 break-all text-xs font-mono text-cyan-400 select-all cursor-pointer text-center">
                        TXXXXXXXXXXXXXXX
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-black text-gray-500 uppercase ml-1">Transaction ID / Hash</label>
                        <input
                            type="text"
                            placeholder="Enter 64-character hash"
                            className="w-full p-3 bg-zinc-800 border border-zinc-700 rounded-lg outline-none focus:border-primary text-white text-sm placeholder:text-zinc-600"
                        />
                    </div>
                </div>
            )
        },
        {
            id: 'cod',
            title: 'Cash on Delivery',
            icon: '🚚',
            desc: 'Pay with cash upon delivery. *Note: Only for products in stock in BD warehouse or partial payment orders.',
            fields: null
        }
    ];

    return (
        <div className="mt-6 space-y-3">
            {methods.map((m) => (
                <div
                    key={m.id}
                    className={`border-2 rounded-2xl transition-all duration-300 overflow-hidden ${selected === m.id
                        ? 'border-primary bg-orange-50/20'
                        : 'border-gray-100 bg-white hover:border-gray-200'
                        }`}
                >
                    {/* Method Header (Clickable Label) */}
                    <label className="flex items-center p-4 md:p-5 cursor-pointer group">
                        <div className="relative flex items-center justify-center">
                            <input
                                type="radio"
                                name="payment"
                                className="w-5 h-5 accent-primary cursor-pointer"
                                checked={selected === m.id}
                                onChange={() => onChange(m.id)}
                            />
                        </div>

                        <div className="flex-1 ml-4">
                            <span className={`text-sm md:text-base font-black uppercase tracking-tight transition-colors ${selected === m.id ? 'text-gray-900' : 'text-gray-500'
                                }`}>
                                {m.title}
                            </span>
                        </div>

                        <div className={`text-2xl transition-transform duration-300 ${selected === m.id ? 'scale-110' : 'opacity-40 grayscale'}`}>
                            {m.icon}
                        </div>
                    </label>

                    {/* Expandable Content Section */}
                    {selected === m.id && (
                        <div className="px-5 pb-5 md:ml-9 animate-fadeIn">
                            <div className="text-xs md:text-sm text-gray-500 leading-relaxed font-medium mb-4 pr-4 border-l-2 border-gray-200 pl-4 italic">
                                {m.desc}
                            </div>
                            {m.fields}
                        </div>
                    )}
                </div>
            ))}

            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.3s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default PaymentMethods;