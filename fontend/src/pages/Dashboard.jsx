import React, { useEffect, useState } from 'react';
import api from '../api/config';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('Dashboard');
    const [stats, setStats] = useState({ pending: 0, processing: 0, completed: 0 });
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
    const [profileData, setProfileData] = useState({ name: user?.name, email: user?.email, phone: user?.phone });
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem('token');
                const config = { headers: { Authorization: `Bearer ${token}` } };

                const [statsRes, ordersRes] = await Promise.all([
                    api.get('/orders/stats', config),
                    api.get('/orders/myorders', config)
                ]);

                setStats(statsRes.data);
                setOrders(ordersRes.data);
            } catch (err) { console.log("Fetch Error:", err); }
            finally { setLoading(false); }
        };
        fetchData();
    }, []);

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
        window.location.reload();
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        try {
            const res = await api.put('/auth/profile', profileData, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            localStorage.setItem('user', JSON.stringify(res.data.user));
            setUser(res.data.user);
            alert("✅ Profile Updated Successfully!");
        } catch (err) { alert("Update failed."); }
    };

    const menuItems = [
        { id: 'Dashboard', icon: '⊞' },
        { id: 'Orders', icon: '🛍️' },
        { id: 'Payments', icon: '💳' },
        { id: 'QC', icon: '🛡️' },
        { id: 'Support', icon: '🎧' },
        { id: 'Points', icon: '⭐' },
        { id: 'Delivery', icon: '🚚' },
        { id: 'Refunds', icon: '🔄' },
        { id: 'Settings', icon: '⚙️' },
        { id: 'Logout', icon: '⏻', action: handleLogout },
    ];

    if (loading) return <div className="flex justify-center items-center h-screen"><div className="spinner"></div></div>;

    return (
        <div className="bg-gray-50 min-h-screen pb-12">

            {/* --- ১. টপ প্রোফাইল এবং নেভিগেশন বার --- */}
            <div className="bg-white border-b border-gray-100 shadow-sm sticky top-0 md:static z-40">
                <div className="container py-4">
                    <div className="flex flex-col lg:flex-row items-center gap-6">
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-primary text-white rounded-full flex items-center justify-center text-3xl font-black shadow-lg shadow-orange-200">
                            {user?.name ? user.name[0] : 'U'}
                        </div>

                        <div className="flex-1 text-center lg:text-left">
                            <h3 className="text-xl font-black text-gray-800">{user?.phone || 'No Phone'}</h3>
                            <div className="mt-1 flex flex-wrap justify-center lg:justify-start gap-2">
                                <span className="bg-orange-50 text-primary border border-orange-100 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
                                    ⭐ 0 Points
                                </span>
                                <span className="bg-gray-100 text-gray-600 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
                                    {user?.email}
                                </span>
                            </div>
                        </div>

                        {/* আইকন মেনু - মোবাইলে হরাইজন্টাল স্ক্রল হবে */}
                        <div className="flex gap-1 overflow-x-auto pb-2 w-full lg:w-auto no-scrollbar scroll-smooth">
                            {menuItems.map(item => (
                                <div
                                    key={item.id}
                                    onClick={item.action ? item.action : () => setActiveTab(item.id)}
                                    className={`flex flex-col items-center min-w-[75px] p-3 rounded-2xl cursor-pointer transition-all duration-300 ${activeTab === item.id
                                        ? 'bg-white shadow-xl shadow-gray-200 scale-105 border border-gray-50'
                                        : 'hover:bg-gray-50 text-gray-400'
                                        }`}
                                >
                                    <span className={`text-2xl ${activeTab === item.id ? 'text-primary' : ''}`}>{item.icon}</span>
                                    <span className={`text-[10px] font-black uppercase mt-1 tracking-tighter ${activeTab === item.id ? 'text-gray-800' : ''}`}>{item.id}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mt-8 flex flex-col lg:flex-row gap-8">

                {/* --- ২. ডাইনামিক কন্টেন্ট এরিয়া --- */}
                <div className="flex-[3]">

                    {/* Dashboard Tab */}
                    {activeTab === 'Dashboard' && (
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                <StatCard label="Pending" value={stats.pending} color="border-primary" icon="⏳" />
                                <StatCard label="Processing" value={stats.processing} color="border-secondary" icon="📦" />
                                <StatCard label="Completed" value={stats.completed} color="border-green-500" icon="✅" />
                            </div>
                            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                                <h3 className="text-lg font-black text-gray-800 mb-6 uppercase tracking-widest">Recently Viewed</h3>
                                <div className="py-20 text-center">
                                    <div className="text-5xl mb-4 opacity-20">📂</div>
                                    <p className="text-gray-400 font-medium">You haven't viewed any products recently.</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Orders Tab */}
                    {activeTab === 'Orders' && (
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-black text-gray-800 mb-8 border-b pb-4">Order History</h3>
                            {orders.length === 0 ? (
                                <p className="text-center py-10 text-gray-400">No orders placed yet.</p>
                            ) : (
                                <div className="space-y-4">
                                    {orders.map(order => (
                                        <div key={order._id} className="flex items-center gap-4 p-4 rounded-2xl border border-gray-50 hover:bg-gray-50 transition-colors">
                                            <img src={order.orderItems[0]?.pic} className="w-16 h-16 rounded-xl object-cover shadow-sm" alt="product" />
                                            <div className="flex-1">
                                                <div className="font-bold text-gray-800 text-sm">Order ID: #{order._id.substring(18).toUpperCase()}</div>
                                                <div className="text-xs text-gray-400 mt-1">{new Date(order.createdAt).toDateString()}</div>
                                            </div>
                                            <div className="text-right">
                                                <div className="font-black text-primary text-base">${order.totalPrice.toFixed(2)}</div>
                                                <span className="inline-block mt-1 text-[10px] bg-green-50 text-green-600 px-3 py-1 rounded-full font-black uppercase tracking-widest">
                                                    {order.status}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Settings Tab */}
                    {activeTab === 'Settings' && (
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 max-w-2xl mx-auto lg:mx-0">
                            <h3 className="text-lg font-black text-gray-800 mb-8">Account Settings</h3>
                            <form onSubmit={handleUpdateProfile} className="space-y-5">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-400 uppercase ml-1">Full Name</label>
                                    <input className="w-full p-4 rounded-2xl border border-gray-200 outline-none focus:border-primary transition-all font-medium" type="text" value={profileData.name} onChange={e => setProfileData({ ...profileData, name: e.target.value })} />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-400 uppercase ml-1">Phone Number</label>
                                    <input className="w-full p-4 rounded-2xl border border-gray-200 outline-none focus:border-primary transition-all font-medium" type="text" value={profileData.phone} onChange={e => setProfileData({ ...profileData, phone: e.target.value })} />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-400 uppercase ml-1">Email Address</label>
                                    <input className="w-full p-4 rounded-2xl border border-gray-200 outline-none focus:border-primary transition-all font-medium" type="email" value={profileData.email} onChange={e => setProfileData({ ...profileData, email: e.target.value })} />
                                </div>
                                <button type="submit" className="w-full bg-primary text-white py-4 rounded-2xl font-black text-base shadow-lg shadow-orange-200 hover:bg-orange-600 transition-all active:scale-95 uppercase tracking-tighter">
                                    Save Profile Changes
                                </button>
                            </form>
                        </div>
                    )}

                    {/* Maintenance Placeholder */}
                    {['Payments', 'QC', 'Support', 'Points', 'Delivery', 'Refunds'].includes(activeTab) && (
                        <div className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100 text-center">
                            <div className="text-6xl mb-6 animate-bounce">🏗️</div>
                            <h3 className="text-xl font-black text-gray-800 mb-2 uppercase">{activeTab} Section</h3>
                            <p className="text-gray-400">This module is currently under maintenance. <br /> Check back soon!</p>
                        </div>
                    )}
                </div>

                {/* --- ৩. রাইট সাইডবার (Account Manager) --- */}
                <div className="flex-1">
                    <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-50 text-center sticky top-24">
                        <div className="relative inline-block">
                            <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" className="w-20 h-20 rounded-full border-4 border-gray-50 mx-auto shadow-sm" alt="Manager" />
                            <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                        </div>
                        <h4 className="mt-4 font-black text-gray-800">Your Account Manager</h4>
                        <div className="mt-2 text-[10px] bg-primary/10 text-primary px-3 py-1 rounded-full font-black inline-block uppercase tracking-widest">Available Now</div>
                        <p className="text-xs text-gray-500 mt-4 leading-relaxed">Hi <strong>{user?.name?.split(' ')[0]}</strong>, I'm here to help you with your 1688 product sourcing and shipping questions.</p>
                        <button className="w-full py-4 mt-6 bg-secondary text-white rounded-2xl font-black text-sm shadow-lg shadow-cyan-900/20 hover:bg-opacity-90 transition-all active:scale-95 flex items-center justify-center gap-2">
                            <span>📞</span> Contact Manager
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

// --- সাব কম্পোনেন্ট: স্ট্যাটাস কার্ড (Tailwind Version) ---
const StatCard = ({ label, value, color, icon }) => (
    <div className={`bg-white p-6 rounded-3xl shadow-sm border-l-8 ${color} flex justify-between items-center group hover:shadow-md transition-shadow`}>
        <div>
            <p className="text-xs font-black text-gray-400 uppercase tracking-widest">{label}</p>
            <h2 className="text-4xl font-black text-gray-800 mt-1">{value}</h2>
        </div>
        <div className="text-3xl grayscale group-hover:grayscale-0 transition-all">{icon}</div>
    </div>
);

export default Dashboard;