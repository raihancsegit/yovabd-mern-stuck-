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
        { title: 'Total Revenue', value: `$${stats.totalRevenue.toFixed(2)}`, icon: '💰', color: 'text-green-400', bg: 'bg-green-400/10' },
        { title: 'All Orders', value: stats.totalOrders, icon: '📦', color: 'text-blue-400', bg: 'bg-blue-400/10' },
        { title: 'Pending Orders', value: stats.pendingOrders, icon: '⏳', color: 'text-amber-400', bg: 'bg-amber-400/10' },
        { title: 'Total Customers', value: stats.totalUsers, icon: '👥', color: 'text-rose-400', bg: 'bg-rose-400/10' },
    ];

    return (
        <AdminLayout>
            <div className="mb-10">
                <h2 className="text-3xl font-black text-white tracking-tight">Dashboard <span className="text-primary">Overview</span></h2>
                <p className="text-zinc-500 text-sm mt-1">Real-time statistics of YouvaBD platform.</p>
            </div>

            {/* Stats Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {cards.map((card, i) => (
                    <div key={i} className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl transition-all hover:border-zinc-700 group">
                        <div className={`w-12 h-12 ${card.bg} ${card.color} rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform`}>
                            {card.icon}
                        </div>
                        <div className="text-xs font-black text-zinc-500 uppercase tracking-[0.15em]">{card.title}</div>
                        <div className="text-3xl font-black text-white mt-2 tracking-tighter">{card.value}</div>
                    </div>
                ))}
            </div>

            {/* System Status Section */}
            <div className="mt-10 bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl backdrop-blur-sm">
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-3 h-3 bg-primary rounded-full animate-ping"></div>
                    <h3 className="text-lg font-bold text-white">System Operational</h3>
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed max-w-2xl">
                    All core systems are running smoothly. The connection to 1688 API (OTAPI) and Image Search gateway is active.
                    Server latency is minimal.
                </p>
            </div>
        </AdminLayout>
    );
};

export default AdminDashboard;