import React, { useState, useEffect } from 'react';
import api from '../../api/config';
import AdminLayout from '../../components/admin/AdminLayout';

const GeneralSettings = () => {
    const [settings, setSettings] = useState({});
    const token = localStorage.getItem('token');

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const res = await api.get('/admin/settings', { headers: { Authorization: `Bearer ${token}` } });
                setSettings(res.data);
            } catch (err) { console.log(err); }
        };
        fetchSettings();
    }, [token]);

    const handleUpdate = async () => {
        try {
            await api.post('/admin/settings', settings, { headers: { Authorization: `Bearer ${token}` } });
            alert("✅ Settings Updated Globally! All prices will reflect these changes.");
        } catch (err) { alert("Update failed"); }
    };

    return (
        <AdminLayout>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                <div>
                    <h2 className="text-3xl font-black text-white tracking-tight">⚙️ Master <span className="text-primary">Configuration</span></h2>
                    <p className="text-zinc-500 text-sm mt-1">Control your business logic, pricing, and automated systems.</p>
                </div>
                <button
                    onClick={handleUpdate}
                    className="bg-primary hover:bg-orange-600 text-white font-black px-10 py-4 rounded-2xl shadow-xl shadow-orange-900/20 transition-all active:scale-95 uppercase tracking-widest text-xs"
                >
                    Save All Changes
                </button>
            </div>

            <div className="space-y-10 max-w-6xl pb-20">

                {/* --- Section 1: Business Logic & Pricing --- */}
                <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-[32px] shadow-2xl">
                    <h4 className="text-primary font-black uppercase tracking-[0.2em] text-xs mb-8 flex items-center gap-2">
                        💰 Pricing Engine & Currency
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="space-y-2">
                            <label className="dark-label">Profit Markup (%)</label>
                            <input type="number" placeholder="10" value={settings.profitMargin || ''} onChange={e => setSettings({ ...settings, profitMargin: e.target.value })} className="dark-input" />
                        </div>
                        <div className="space-y-2">
                            <label className="dark-label">USDT to BDT Rate</label>
                            <input type="number" value={settings.usdtToBdt || ''} onChange={e => setSettings({ ...settings, usdtToBdt: e.target.value })} className="dark-input" />
                        </div>
                        <div className="space-y-2">
                            <label className="dark-label">CNY to USDT Rate</label>
                            <input type="number" value={settings.usdtToCny || ''} onChange={e => setSettings({ ...settings, usdtToCny: e.target.value })} className="dark-input" />
                        </div>
                        <div className="space-y-2">
                            <label className="dark-label">Min. Order (USD)</label>
                            <input type="number" value={settings.minOrderValue || ''} onChange={e => setSettings({ ...settings, minOrderValue: e.target.value })} className="dark-input" />
                        </div>
                    </div>
                </div>

                {/* --- Section 2: Payment Gateway Details --- */}
                <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-[32px] shadow-2xl">
                    <h4 className="text-primary font-black uppercase tracking-[0.2em] text-xs mb-8 flex items-center gap-2">
                        💳 Payment Configurations
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-2">
                            <label className="dark-label">USDT Wallet (TRC20)</label>
                            <input type="text" placeholder="TXXXX..." value={settings.usdtAddress || ''} onChange={e => setSettings({ ...settings, usdtAddress: e.target.value })} className="dark-input" />
                        </div>
                        <div className="space-y-2">
                            <label className="dark-label">bKash Merchant/Personal</label>
                            <input type="text" value={settings.bkashNumber || ''} onChange={e => setSettings({ ...settings, bkashNumber: e.target.value })} className="dark-input" />
                        </div>
                        <div className="space-y-2">
                            <label className="dark-label">Nagad Number</label>
                            <input type="text" value={settings.nagadNumber || ''} onChange={e => setSettings({ ...settings, nagadNumber: e.target.value })} className="dark-input" />
                        </div>
                    </div>
                </div>

                {/* --- Section 3: Shipping & Logistics --- */}
                <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-[32px] shadow-2xl">
                    <h4 className="text-primary font-black uppercase tracking-[0.2em] text-xs mb-8 flex items-center gap-2">
                        🚚 Logistics & Shipping
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <input type="number" placeholder="Air Rate (KG)" value={settings.shippingRateAir || ''} onChange={e => setSettings({ ...settings, shippingRateAir: e.target.value })} className="dark-input" />
                            <input type="text" placeholder="Air Delivery Time" value={settings.shippingTextAir || ''} onChange={e => setSettings({ ...settings, shippingTextAir: e.target.value })} className="dark-input" />
                        </div>
                        <div className="space-y-4">
                            <input type="number" placeholder="Sea Rate (KG)" value={settings.shippingRateSea || ''} onChange={e => setSettings({ ...settings, shippingRateSea: e.target.value })} className="dark-input" />
                            <input type="text" placeholder="Sea Delivery Time" value={settings.shippingTextSea || ''} onChange={e => setSettings({ ...settings, shippingTextSea: e.target.value })} className="dark-input" />
                        </div>
                    </div>
                </div>

                {/* --- Section 4: Support & API --- */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-[32px]">
                        <h4 className="text-zinc-500 font-black uppercase tracking-[0.2em] text-[10px] mb-6">📞 Customer Support</h4>
                        <div className="space-y-4">
                            <input type="text" placeholder="Phone Number" value={settings.contactPhone || ''} onChange={e => setSettings({ ...settings, contactPhone: e.target.value })} className="dark-input" />
                            <input type="email" placeholder="Email Address" value={settings.contactEmail || ''} onChange={e => setSettings({ ...settings, contactEmail: e.target.value })} className="dark-input" />
                        </div>
                    </div>
                    <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-[32px]">
                        <h4 className="text-zinc-500 font-black uppercase tracking-[0.2em] text-[10px] mb-6">🔑 System API Access</h4>
                        <div className="space-y-4">
                            <input type="password" placeholder="RapidAPI Key" value={settings.rapidApiKey || ''} onChange={e => setSettings({ ...settings, rapidApiKey: e.target.value })} className="dark-input" />
                        </div>
                    </div>
                </div>

            </div>

            <style>{`
                .dark-label {
                    display: block;
                    font-size: 10px;
                    font-weight: 900;
                    color: #52525b;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                    margin-left: 4px;
                }
                .dark-input {
                    width: 100%;
                    padding: 16px;
                    background-color: #000;
                    border: 1px solid #27272a;
                    border-radius: 16px;
                    color: #fff;
                    font-size: 14px;
                    font-weight: 500;
                    outline: none;
                    transition: all 0.3s ease;
                }
                .dark-input:focus {
                    border-color: #ff6a00;
                    box-shadow: 0 0 0 4px rgba(255, 106, 0, 0.05);
                    background-color: #050505;
                }
            `}</style>
        </AdminLayout>
    );
};

export default GeneralSettings;