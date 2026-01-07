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
            alert("✅ Settings Updated Globally!");
        } catch (err) { alert("Update failed"); }
    };

    return (
        <AdminLayout>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <h2 style={{ color: '#fff', margin: 0 }}>⚙️ Global Settings</h2>
                <button onClick={handleUpdate} style={saveBtn}>SAVE ALL CHANGES</button>
            </div>

            <div style={container}>

                {/* Section 1: Pricing & Conversion */}
                <div style={sectionCard}>
                    <h4 style={sectionTitle}>💰 Pricing & Currency</h4>
                    <div style={grid}>
                        <div style={group}><label style={label}>USDT to BDT Rate</label><input type="number" value={settings.usdtToBdt || ''} onChange={e => setSettings({ ...settings, usdtToBdt: e.target.value })} style={darkInp} /></div>
                        <div style={group}><label style={label}>Profit Margin (%)</label><input type="number" value={settings.profitMargin || ''} onChange={e => setSettings({ ...settings, profitMargin: e.target.value })} style={darkInp} /></div>
                        <div style={group}><label style={label}>Fixed Service Charge</label><input type="number" value={settings.serviceCharge || ''} onChange={e => setSettings({ ...settings, serviceCharge: e.target.value })} style={darkInp} /></div>
                    </div>
                </div>

                {/* Section 2: Shipping Options */}
                <div style={sectionCard}>
                    <h4 style={sectionTitle}>🚚 Shipping Methods</h4>
                    <div style={grid}>
                        <div style={group}><label style={label}>Air Rate (Per KG)</label><input type="number" value={settings.shippingRateAir || ''} onChange={e => setSettings({ ...settings, shippingRateAir: e.target.value })} style={darkInp} /></div>
                        <div style={group}><label style={label}>Air Delivery Text</label><input type="text" value={settings.shippingTextAir || ''} onChange={e => setSettings({ ...settings, shippingTextAir: e.target.value })} style={darkInp} /></div>
                        <div style={group}><label style={label}>Sea Rate (Per KG)</label><input type="number" value={settings.shippingRateSea || ''} onChange={e => setSettings({ ...settings, shippingRateSea: e.target.value })} style={darkInp} /></div>
                        <div style={group}><label style={label}>Sea Delivery Text</label><input type="text" value={settings.shippingTextSea || ''} onChange={e => setSettings({ ...settings, shippingTextSea: e.target.value })} style={darkInp} /></div>
                    </div>
                </div>

                {/* Section 3: Contact Info */}
                <div style={sectionCard}>
                    <h4 style={sectionTitle}>📞 Contact Information</h4>
                    <div style={grid}>
                        <div style={group}><label style={label}>Support Phone</label><input type="text" value={settings.contactPhone || ''} onChange={e => setSettings({ ...settings, contactPhone: e.target.value })} style={darkInp} /></div>
                        <div style={group}><label style={label}>Support Email</label><input type="email" value={settings.contactEmail || ''} onChange={e => setSettings({ ...settings, contactEmail: e.target.value })} style={darkInp} /></div>
                        <div style={{ ...group, gridColumn: 'span 2' }}><label style={label}>Office Address</label><input type="text" value={settings.siteAddress || ''} onChange={e => setSettings({ ...settings, siteAddress: e.target.value })} style={darkInp} /></div>
                    </div>
                </div>

                {/* Section 4: API Credentials */}
                <div style={sectionCard}>
                    <h4 style={sectionTitle}>🔑 API Configuration</h4>
                    <div style={group}>
                        <label style={label}>RapidAPI Key (Sixteen88)</label>
                        <input type="password" value={settings.rapidApiKey || ''} onChange={e => setSettings({ ...settings, rapidApiKey: e.target.value })} style={darkInp} />
                    </div>
                </div>

            </div>
        </AdminLayout>
    );
};

// --- Styles ---
const container = { display: 'flex', flexDirection: 'column', gap: '25px', paddingBottom: '50px' };
const sectionCard = { background: '#111', padding: '30px', borderRadius: '12px', border: '1px solid #222' };
const sectionTitle = { color: '#ff6a00', marginBottom: '20px', fontSize: '16px', borderBottom: '1px solid #222', paddingBottom: '10px' };
const grid = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' };
const group = { display: 'flex', flexDirection: 'column', gap: '8px' };
const label = { fontSize: '11px', color: '#666', fontWeight: 'bold', textTransform: 'uppercase' };
const darkInp = {
    padding: '12px',
    background: '#1a1a1a', // নিশ্চিত ডার্ক ব্যাকগ্রাউন্ড
    border: '1px solid #333',
    borderRadius: '6px',
    color: '#fff',
    fontSize: '14px',
    outline: 'none'
};
const saveBtn = { padding: '12px 30px', background: '#ff6a00', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' };

export default GeneralSettings;