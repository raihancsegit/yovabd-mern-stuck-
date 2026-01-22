import React, { useEffect, useState } from 'react';
import api from '../../api/config';

const PaymentMethods = ({ selected, onChange }) => {
    const [settings, setSettings] = useState({});

    useEffect(() => {
        api.get('/settings').then(res => setSettings(res.data)).catch(err => console.log(err));
    }, []);

    const methods = [
        {
            id: 'card',
            title: 'Credit / Debit Card',
            icon: '💳',
            desc: 'Pay securely using your Visa or Mastercard. Fast and secure encryption.',
            fields: (
                <div className="bg-gray-50 p-4 rounded-xl space-y-3 mt-4 border border-gray-100 shadow-inner">
                    <input type="text" placeholder="Card Number" className="w-full p-3 bg-white border border-gray-200 rounded-lg outline-none focus:border-primary text-sm" />
                    <div className="flex gap-3">
                        <input type="text" placeholder="MM/YY" className="w-full p-3 bg-white border border-gray-200 rounded-lg outline-none focus:border-primary text-sm" />
                        <input type="password" placeholder="CVV" className="w-full p-3 bg-white border border-gray-200 rounded-lg outline-none focus:border-primary text-sm" />
                    </div>
                </div>
            )
        },
        {
            id: 'usdt',
            title: 'USDT (TRC20)',
            icon: '🪙',
            desc: `Transfer total USDT to our wallet: ${settings.usdtAddress || 'Loading...'}`,
            fields: (
                <div className="bg-gray-900 p-4 rounded-xl mt-4 border-l-4 border-primary">
                    <div className="bg-black/30 p-2 rounded text-[10px] font-mono text-cyan-400 break-all text-center">
                        {settings.usdtAddress || 'Not Configured'}
                    </div>
                    <input type="text" placeholder="Transaction Hash" className="w-full p-3 mt-3 bg-zinc-800 border border-zinc-700 rounded-lg outline-none text-white text-xs" />
                </div>
            )
        },
        {
            id: 'bkash',
            title: 'bKash / Nagad',
            icon: '📱',
            desc: `Personal/Merchant Number: ${settings.bkashNumber || 'N/A'} (bKash), ${settings.nagadNumber || 'N/A'} (Nagad)`,
            fields: (
                <div className="bg-orange-50 p-4 rounded-xl mt-4 border border-orange-100">
                    <p className="text-xs text-orange-800 mb-2 font-bold uppercase">Send Money & Enter TRXID</p>
                    <input type="text" placeholder="Transaction ID" className="w-full p-3 bg-white border border-orange-200 rounded-lg outline-none focus:border-primary text-sm" />
                </div>
            )
        },
        { id: 'cod', title: 'Cash on Delivery', icon: '🚚', desc: 'Pay at your doorstep in Bangladesh.', fields: null }
    ];

    return (
        <div className="mt-6 space-y-3">
            {methods.map((m) => (
                <div key={m.id} className={`border-2 rounded-2xl transition-all duration-300 overflow-hidden ${selected === m.id ? 'border-primary bg-orange-50/10' : 'border-gray-100 bg-white hover:border-gray-200'}`}>
                    <label className="flex items-center p-4 cursor-pointer group">
                        <input type="radio" className="w-5 h-5 accent-primary" checked={selected === m.id} onChange={() => onChange(m.id)} />
                        <span className={`flex-1 ml-4 text-sm font-black uppercase tracking-tight ${selected === m.id ? 'text-gray-900' : 'text-gray-400'}`}>{m.title}</span>
                        <div className={`text-xl ${selected === m.id ? 'opacity-100' : 'opacity-30 grayscale'}`}>{m.icon}</div>
                    </label>
                    {selected === m.id && (
                        <div className="px-5 pb-5 ml-9 animate-fadeIn">
                            <div className="text-xs text-gray-500 border-l-2 border-gray-200 pl-4 italic mb-4">{m.desc}</div>
                            {m.fields}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

export default PaymentMethods;