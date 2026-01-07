import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const AdminLayout = ({ children }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const user = JSON.parse(localStorage.getItem('user'));

    const menuItems = [
        { name: 'Dashboard', path: '/admin', icon: '📊' },
        { name: 'Orders', path: '/admin/orders', icon: '📦' },
        { name: 'Banners', path: '/admin/banners', icon: '🖼️' },
        { name: 'Settings', path: '/admin/settings', icon: '⚙️' },
        { name: 'Users', path: '/admin/users', icon: '👥' },
    ];

    return (
        <div style={{ display: 'flex', height: '100vh', width: '100vw', backgroundColor: '#000', color: '#fff', overflow: 'hidden' }}>

            {/* Sidebar - Dark Theme */}
            <div style={{ width: '260px', backgroundColor: '#111', borderRight: '1px solid #333', display: 'flex', flexDirection: 'column' }}>
                <div style={{ padding: '30px 20px', textAlign: 'center', borderBottom: '1px solid #222' }}>
                    <h2 style={{ color: '#ff6a00', fontSize: '22px', fontWeight: 'bold' }}>YouvaBD Admin</h2>
                </div>

                <nav style={{ flex: 1, padding: '20px' }}>
                    {menuItems.map((item) => (
                        <Link key={item.path} to={item.path} style={{
                            ...navLink,
                            backgroundColor: location.pathname === item.path ? '#ff6a00' : 'transparent',
                            color: '#fff',
                        }}>
                            <span style={{ marginRight: '12px' }}>{item.icon}</span> {item.name}
                        </Link>
                    ))}
                </nav>

                <div style={{ padding: '20px', borderTop: '1px solid #222' }}>
                    <button onClick={() => navigate('/')} style={exitBtn}>View Store ↗</button>
                </div>
            </div>

            {/* Main Content Area - Dark Theme */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#0a0a0a' }}>

                <header style={topHeader}>
                    <h3 style={{ margin: 0, color: '#fff' }}>Control Panel</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <span style={{ fontSize: '14px', color: '#aaa' }}>Welcome, <strong>{user?.name}</strong></span>
                        <div style={avatar}>{user?.name[0]}</div>
                    </div>
                </header>

                <div style={{ flex: 1, padding: '40px', overflowY: 'auto', color: '#fff' }}>
                    {children}
                </div>
            </div>
        </div>
    );
};

const navLink = { display: 'flex', alignItems: 'center', padding: '12px 20px', borderRadius: '8px', textDecoration: 'none', marginBottom: '10px', fontWeight: '500', fontSize: '15px', transition: '0.3s' };
const topHeader = { height: '70px', backgroundColor: '#111', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', borderBottom: '1px solid #222' };
const avatar = { width: '38px', height: '38px', background: '#ff6a00', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#fff' };
const exitBtn = { width: '100%', padding: '12px', background: 'transparent', color: '#ff6a00', border: '1px solid #ff6a00', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', transition: '0.3s' };

export default AdminLayout;