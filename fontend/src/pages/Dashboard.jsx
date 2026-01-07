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
            alert("Profile Updated Successfully!");
        } catch (err) { alert("Update failed."); }
    };

    // --- ১০টি মেনু আইটেম ---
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

    if (loading) return <div className="spinner-container"><div className="spinner"></div></div>;

    return (
        <div style={{ backgroundColor: '#f4f7f6', minHeight: '100vh', paddingBottom: '50px' }}>

            {/* --- ১. টপ প্রোফাইল এবং নেভিগেশন বার --- */}
            <div style={topNavSection}>
                <div className="container">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '20px 0' }}>
                        <div style={avatar}>{user?.name ? user.name[0] : 'U'}</div>
                        <div style={{ flex: 1 }}>
                            <h3 style={{ margin: 0 }}>{user?.phone || 'No Phone'}</h3>
                            <span style={pointsBadge}>⭐ 0 Points</span>
                        </div>

                        {/* আইকন মেনু */}
                        <div style={iconNav}>
                            {menuItems.map(item => (
                                <div
                                    key={item.id}
                                    onClick={item.action ? item.action : () => setActiveTab(item.id)}
                                    style={{ ...navIconBox, backgroundColor: activeTab === item.id ? '#fff' : 'transparent', boxShadow: activeTab === item.id ? '0 4px 12px rgba(0,0,0,0.05)' : 'none' }}
                                >
                                    <span style={{ fontSize: '20px' }}>{item.icon}</span>
                                    <span style={{ fontSize: '11px', fontWeight: 'bold', marginTop: '5px' }}>{item.id}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="container" style={{ marginTop: '30px', display: 'flex', gap: '30px' }}>

                {/* --- ২. ডাইনামিক কন্টেন্ট এরিয়া --- */}
                <div style={{ flex: 3 }}>

                    {/* Dashboard Tab */}
                    {activeTab === 'Dashboard' && (
                        <div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px' }}>
                                <StatCard label="Pending" value={stats.pending} color="#ff6a00" />
                                <StatCard label="Processing" value={stats.processing} color="#008296" />
                                <StatCard label="Completed" value={stats.completed} color="#27ae60" />
                            </div>
                            <div style={contentCard}>
                                <h3>Recently Viewed</h3>
                                <p style={{ color: '#999', textAlign: 'center', padding: '40px' }}>You haven't viewed any products recently.</p>
                            </div>
                        </div>
                    )}

                    {/* Orders Tab */}
                    {activeTab === 'Orders' && (
                        <div style={contentCard}>
                            <h3>My Orders History</h3>
                            {orders.length === 0 ? <p>No orders placed yet.</p> : orders.map(order => (
                                <div key={order._id} style={orderRow}>
                                    <img src={order.orderItems[0]?.pic} width="50" height="50" style={{ borderRadius: '5px' }} />
                                    <div style={{ flex: 1, marginLeft: '15px' }}>
                                        <strong>Order #{order._id.substring(18)}</strong>
                                        <div style={{ fontSize: '12px', color: '#888' }}>{new Date(order.createdAt).toDateString()}</div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontWeight: 'bold', color: '#ff6a00' }}>${order.totalPrice.toFixed(2)}</div>
                                        <span style={statusBadge}>{order.status}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Settings Tab */}
                    {activeTab === 'Settings' && (
                        <div style={{ ...contentCard, maxWidth: '600px' }}>
                            <h3>Update Profile</h3>
                            <form onSubmit={handleUpdateProfile} style={formStyle}>
                                <div style={inpGrp}><label>Full Name</label><input style={inp} type="text" value={profileData.name} onChange={e => setProfileData({ ...profileData, name: e.target.value })} /></div>
                                <div style={inpGrp}><label>Phone Number</label><input style={inp} type="text" value={profileData.phone} onChange={e => setProfileData({ ...profileData, phone: e.target.value })} /></div>
                                <div style={inpGrp}><label>Email Address</label><input style={inp} type="email" value={profileData.email} onChange={e => setProfileData({ ...profileData, email: e.target.value })} /></div>
                                <button type="submit" style={saveBtn}>Save Changes</button>
                            </form>
                        </div>
                    )}

                    {/* Placeholder Tabs for Other Menus */}
                    {['Payments', 'QC', 'Support', 'Points', 'Delivery', 'Refunds'].includes(activeTab) && (
                        <div style={contentCard}>
                            <h3>{activeTab} Section</h3>
                            <div style={{ textAlign: 'center', padding: '60px' }}>
                                <div style={{ fontSize: '40px', marginBottom: '10px' }}>🏗️</div>
                                <p>The <strong>{activeTab}</strong> module is under maintenance. <br /> This feature will be available soon in YouvaBD.</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* --- ৩. রাইট সাইডবার (Account Manager) --- */}
                <div style={{ flex: 1 }}>
                    <div style={managerCard}>
                        <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" width="70" style={{ borderRadius: '50%', border: '3px solid #f0f0f0' }} alt="" />
                        <h4 style={{ margin: '15px 0 5px 0' }}>Your Account Manager</h4>
                        <div style={{ background: '#ff6a00', color: '#fff', padding: '2px 10px', borderRadius: '10px', fontSize: '11px', display: 'inline-block' }}>Available</div>
                        <p style={{ fontSize: '12px', color: '#666', marginTop: '15px', lineHeight: '1.6' }}>Hi {user?.name}, I am your personal account manager. If you need any help with your 1688 orders, please contact me.</p>
                        <button style={callBtn}>📞 Contact Manager</button>
                    </div>
                </div>

            </div>
        </div>
    );
};

// --- Styles ---
const topNavSection = { backgroundColor: '#fff', borderBottom: '1px solid #eee' };
const avatar = { width: '65px', height: '65px', background: '#e0e0e0', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 'bold', color: '#666' };
const pointsBadge = { display: 'inline-block', background: '#fff7e6', color: '#ff6a00', padding: '2px 12px', borderRadius: '15px', fontSize: '12px', border: '1px solid #ffe5b4' };
const iconNav = { display: 'flex', gap: '5px' };
const navIconBox = { display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '10px 15px', borderRadius: '10px', cursor: 'pointer', transition: '0.3s' };
const contentCard = { background: '#fff', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', marginTop: '15px' };
const orderRow = { display: 'flex', alignItems: 'center', padding: '15px 0', borderBottom: '1px solid #f9f9f9' };
const statusBadge = { fontSize: '10px', background: '#e8f5e9', color: '#2e7d32', padding: '3px 10px', borderRadius: '12px', fontWeight: 'bold' };
const formStyle = { display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' };
const inpGrp = { display: 'flex', flexDirection: 'column', gap: '5px' };
const inp = { padding: '12px', borderRadius: '6px', border: '1px solid #ddd' };
const saveBtn = { padding: '15px', background: '#ff6a00', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' };
const managerCard = { background: '#fff', padding: '30px', borderRadius: '15px', textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' };
const callBtn = { width: '100%', padding: '12px', marginTop: '20px', background: '#008296', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' };

const StatCard = ({ label, value, color }) => (
    <div style={{ background: '#fff', padding: '25px', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', borderLeft: `6px solid ${color}` }}>
        <p style={{ margin: 0, color: '#888', fontSize: '14px', textTransform: 'uppercase' }}>{label}</p>
        <h2 style={{ margin: '10px 0 0 0', fontSize: '32px' }}>{value}</h2>
    </div>
);

export default Dashboard;