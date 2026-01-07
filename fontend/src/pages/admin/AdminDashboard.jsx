import React, { useEffect, useState } from 'react';
import api from '../../api/config';
import AdminLayout from '../../components/admin/AdminLayout';

const AdminDashboard = () => {
    const [stats, setStats] = useState({ totalOrders: 0, totalUsers: 0, totalRevenue: 0, pendingOrders: 0 });
    const token = localStorage.getItem('token');

    useEffect(() => {
        api.get('/admin/stats', { headers: { Authorization: `Bearer ${token}` } })
            .then(res => setStats(res.data))
            .catch(err => console.log(err));
    }, [token]);

    const cards = [
        { title: 'Total Revenue', value: `$${stats.totalRevenue.toFixed(2)}`, icon: '💰', color: '#4ade80' },
        { title: 'All Orders', value: stats.totalOrders, icon: '📦', color: '#60a5fa' },
        { title: 'Pending Orders', value: stats.pendingOrders, icon: '⏳', color: '#fbbf24' },
        { title: 'Total Customers', value: stats.totalUsers, icon: '👥', color: '#f87171' },
    ];

    return (
        <AdminLayout>
            <h2 style={{ marginBottom: '30px' }}>Dashboard Overview</h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '25px' }}>
                {cards.map((card, i) => (
                    <div key={i} style={statCard}>
                        <div style={{ fontSize: '24px', marginBottom: '10px' }}>{card.icon}</div>
                        <div style={{ fontSize: '13px', color: '#888', fontWeight: '600', textTransform: 'uppercase' }}>{card.title}</div>
                        <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#fff', marginTop: '5px' }}>{card.value}</div>
                    </div>
                ))}
            </div>

            <div style={{ marginTop: '40px', background: '#111', padding: '30px', borderRadius: '12px', border: '1px solid #222' }}>
                <h3 style={{ color: '#ff6a00' }}>System Status</h3>
                <p style={{ color: '#aaa' }}>All systems are operational. Image search and 1688 API connection is stable.</p>
            </div>
        </AdminLayout>
    );
};

const statCard = { background: '#111', padding: '25px', borderRadius: '15px', border: '1px solid #222', textAlign: 'left' };

export default AdminDashboard;