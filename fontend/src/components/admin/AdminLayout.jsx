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

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
        window.location.reload();
    };

    return (
        <div className="flex h-screen w-screen bg-[#050505] text-white overflow-hidden">

            {/* --- ১. সাইডবার (Sidebar) --- */}
            <aside className="w-72 bg-[#0a0a0a] border-r border-zinc-800 flex flex-col shadow-2xl">
                {/* প্রোফাইল হেড */}
                <div className="p-8 text-center border-b border-zinc-900">
                    <h2 className="text-2xl font-black text-primary tracking-tighter uppercase">
                        Youva<span className="text-white">BD</span>
                        <span className="block text-[10px] text-zinc-500 tracking-[0.3em] mt-1 font-bold">Admin Panel</span>
                    </h2>
                </div>

                {/* নেভিগেশন মেনু */}
                <nav className="flex-1 px-4 py-6 overflow-y-auto space-y-2 no-scrollbar">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center px-5 py-3.5 rounded-xl font-bold transition-all duration-300 group no-underline ${location.pathname === item.path
                                ? 'bg-primary text-white shadow-xl shadow-orange-900/20 scale-[1.02]'
                                : 'text-zinc-500 hover:bg-zinc-900 hover:text-white'
                                }`}
                        >
                            <span className={`mr-4 text-xl transition-transform group-hover:scale-110 ${location.pathname === item.path ? 'opacity-100' : 'opacity-50'}`}>
                                {item.icon}
                            </span>
                            <span className="tracking-tight">{item.name}</span>
                        </Link>
                    ))}
                </nav>

                {/* সাইডবার ফুটার */}
                <div className="p-6 border-t border-zinc-900 bg-[#080808]">
                    <button
                        onClick={() => navigate('/')}
                        className="w-full flex items-center justify-center gap-2 py-3 bg-transparent border border-primary text-primary rounded-xl font-black text-xs uppercase tracking-widest hover:bg-primary hover:text-white transition-all duration-300 active:scale-95"
                    >
                        View Store ↗
                    </button>
                </div>
            </aside>

            {/* --- ২. মেইন কন্টেন্ট এরিয়া (Main Content) --- */}
            <div className="flex-1 flex flex-col overflow-hidden">

                {/* টপ হেডার (Top Bar) */}
                <header className="h-20 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-zinc-800 flex items-center justify-between px-10 z-10 shadow-lg">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <h3 className="text-sm font-black text-zinc-400 uppercase tracking-[0.2em]">Control Center</h3>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="flex flex-col items-end">
                            <span className="text-xs text-zinc-500 font-bold uppercase">Welcome Admin</span>
                            <span className="text-sm font-black text-white tracking-tight">{user?.name}</span>
                        </div>

                        {/* অ্যাভাটার */}
                        <div className="relative group cursor-pointer" onClick={handleLogout}>
                            <div className="w-11 h-11 bg-primary rounded-full flex items-center justify-center font-black text-white shadow-lg shadow-orange-900/30 group-hover:bg-red-600 transition-colors duration-300">
                                {user?.name?.[0]}
                            </div>
                            {/* হোভার করলে লগআউট টেক্সট */}
                            <div className="absolute top-14 right-0 bg-red-600 text-white text-[10px] px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity font-bold uppercase whitespace-nowrap">
                                Click to Logout
                            </div>
                        </div>
                    </div>
                </header>

                {/* মেইন পেজ কন্টেন্ট (Scrollable Area) */}
                <main className="flex-1 p-8 md:p-10 overflow-y-auto bg-[#050505] no-scrollbar">
                    {/* কন্টেন্ট ট্রানজিশন এনিমেশন */}
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {children}
                    </div>
                </main>
            </div>

            {/* গ্লোবাল CSS ফিক্স ফর স্ক্রলবার */}
            <style>{`
                .no-scrollbar::-webkit-scrollbar { display: none; }
                .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
                .animate-in { animation: animateIn 0.5s ease-out; }
                @keyframes animateIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};

export default AdminLayout;