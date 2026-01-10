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
            alert("✅ Global Settings Updated Successfully!");
        } catch (err) { alert("Update failed"); }
    };

    return (
        <AdminLayout>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                <div>
                    <h2 className="text-3xl font-black text-white tracking-tight">⚙️ Global <span className="text-primary">Settings</span></h2>
                    <p className="text-zinc-500 text-sm mt-1">Configure your platform's pricing, shipping and API rules.</p>
                </div>
                <button
                    onClick={handleUpdate}
                    className="bg-primary hover:bg-orange-600 text-white font-black px-8 py-4 rounded-2xl shadow-xl shadow-orange-900/20 transition-all active:scale-95 uppercase tracking-widest text-xs"
                >
                    Save All Changes
                </button>
            </div>

            <div className="space-y-8 max-w-5xl">

                {/* Section 1: Pricing */}
                <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-2xl">
                    <h4 className="text-primary font-black uppercase tracking-[0.2em] text-xs mb-8 flex items-center gap-2">
                        <span className="w-2 h-2 bg-primary rounded-full"></span> Pricing & Currency
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">USDT to BDT Rate</label>
                            <input type="number" value={settings.usdtToBdt || ''} onChange={e => setSettings({ ...settings, usdtToBdt: e.target.value })} className="dark-input" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Profit Margin (%)</label>
                            <input type="number" value={settings.profitMargin || ''} onChange={e => setSettings({ ...settings, profitMargin: e.target.value })} className="dark-input" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Fixed Service Charge</label>
                            <input type="number" value={settings.serviceCharge || ''} onChange={e => setSettings({ ...settings, serviceCharge: e.target.value })} className="dark-input" />
                        </div>
                    </div>
                </div>

                {/* Section 2: Shipping */}
                <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-2xl">
                    <h4 className="text-primary font-black uppercase tracking-[0.2em] text-xs mb-8 flex items-center gap-2">
                        <span className="w-2 h-2 bg-primary rounded-full"></span> Shipping Configuration
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Air Rate (Per KG)</label>
                            <input type="number" value={settings.shippingRateAir || ''} onChange={e => setSettings({ ...settings, shippingRateAir: e.target.value })} className="dark-input" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Air Delivery Info</label>
                            <input type="text" value={settings.shippingTextAir || ''} onChange={e => setSettings({ ...settings, shippingTextAir: e.target.value })} className="dark-input" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Sea Rate (Per KG)</label>
                            <input type="number" value={settings.shippingRateSea || ''} onChange={e => setSettings({ ...settings, shippingRateSea: e.target.value })} className="dark-input" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Sea Delivery Info</label>
                            <input type="text" value={settings.shippingTextSea || ''} onChange={e => setSettings({ ...settings, shippingTextSea: e.target.value })} className="dark-input" />
                        </div>
                    </div>
                </div>

                {/* Section 3: Contact & API */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl">
                        <h4 className="text-primary font-black uppercase tracking-[0.2em] text-xs mb-8">📞 Contact Info</h4>
                        <div className="space-y-6">
                            <input type="text" placeholder="Support Phone" value={settings.contactPhone || ''} onChange={e => setSettings({ ...settings, contactPhone: e.target.value })} className="dark-input" />
                            <input type="email" placeholder="Support Email" value={settings.contactEmail || ''} onChange={e => setSettings({ ...settings, contactEmail: e.target.value })} className="dark-input" />
                        </div>
                    </div>
                    <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl">
                        <h4 className="text-primary font-black uppercase tracking-[0.2em] text-xs mb-8">🔑 API Access</h4>
                        <div className="space-y-6">
                            <input type="password" placeholder="RapidAPI Key" value={settings.rapidApiKey || ''} onChange={e => setSettings({ ...settings, rapidApiKey: e.target.value })} className="dark-input" />
                            <p className="text-[10px] text-zinc-500 font-bold uppercase italic">* Never share this key with anyone.</p>
                        </div>
                    </div>
                </div>

            </div>

            <style>{`
                .dark-input {
                    width: 100%;
                    padding: 14px;
                    background-color: #000;
                    border: 1px solid #27272a;
                    border-radius: 12px;
                    color: #fff;
                    font-size: 14px;
                    outline: none;
                    transition: all 0.3s ease;
                }
                .dark-input:focus {
                    border-color: #ff6a00;
                    box-shadow: 0 0 0 4px rgba(255, 106, 0, 0.1);
                }
            `}</style>
        </AdminLayout>
    );
};

export default GeneralSettings;