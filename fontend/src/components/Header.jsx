import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from 'axios';
import api from '../api/config';

const Header = ({ onSearch, setProducts, setLoading }) => {
    const [query, setQuery] = useState("");
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem('user'));
    const cartItems = useSelector(state => state.cart.items);
    const totalCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

    const handleSearchClick = () => {
        if (query.trim()) { onSearch(query); navigate('/'); }
    };

    const handleLogoClick = () => { setQuery(""); onSearch(""); navigate('/'); };

    const handleLogout = () => { localStorage.clear(); navigate('/login'); window.location.reload(); };

    // --- ইমেজ সার্চ হ্যান্ডলার (FIXED) ---
    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setLoading(true); // এখন এটি কাজ করবে
        navigate('/');

        try {
            const formData = new FormData();
            formData.append('image', file);

            // 🔥 ImgBB API Key এখানে বসান
            const IMGBB_KEY = "ffb3bf369c2524cdd3f63c75a986910b";

            const imgRes = await axios.post(`https://api.imgbb.com/1/upload?key=${IMGBB_KEY}`, formData);
            const publicUrl = imgRes.data.data.url;

            // আমাদের ব্যাকএন্ড কল করা হচ্ছে
            const res = await api.post('/search/image', { imageUrl: publicUrl });
            setProducts(res.data);
            onSearch("Image Search Result"); // টাইটেল আপডেট করার জন্য

        } catch (err) {
            console.error(err);
            alert("Image search failed. Try a smaller or different image.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <header style={{ backgroundColor: '#fff', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', position: 'sticky', top: 0, zIndex: 1000 }}>
            <div style={{ backgroundColor: '#ff6a00', color: '#fff', textAlign: 'center', padding: '5px 0', fontSize: '12px' }}>
                YouvaBD - Premium China Import (USDT)
            </div>

            <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0' }}>
                <Link to="/" onClick={handleLogoClick} style={{ textDecoration: 'none' }}>
                    <div style={{ fontSize: '28px', fontWeight: '900', color: '#ff6a00' }}>YouvaBD</div>
                </Link>

                {/* সার্চ বার ও ক্যামেরা আইকন */}
                <div style={{ flex: 1, display: 'flex', maxWidth: '600px', margin: '0 20px', border: '2px solid #ff6a00', borderRadius: '30px', overflow: 'hidden' }}>
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSearchClick()}
                        style={{ flex: 1, padding: '12px 20px', border: 'none', outline: 'none' }}
                    />

                    <label title="Search by Image" style={{ padding: '10px', cursor: 'pointer', background: '#f8f8f8', display: 'flex', alignItems: 'center' }}>
                        📷
                        <input type="file" hidden accept="image/*" onChange={handleImageUpload} />
                    </label>

                    <button onClick={handleSearchClick} style={{ padding: '0 25px', backgroundColor: '#ff6a00', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>SEARCH</button>
                </div>

                {/* লগইন ও কার্ট */}
                <div style={{ display: 'flex', gap: '20px', alignItems: 'center', fontSize: '14px', fontWeight: '600' }}>
                    {user ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            {/* যদি ইউজার অ্যাডমিন হয়, তবে আলাদা একটি বাটন দেখাবে */}
                            {user.role === 'admin' && (
                                <Link to="/admin" style={{ backgroundColor: '#333', color: '#fff', padding: '5px 12px', borderRadius: '4px', textDecoration: 'none', fontSize: '12px' }}>
                                    Admin Panel
                                </Link>
                            )}

                            <Link to="/dashboard" style={{ textDecoration: 'none', color: '#333', fontWeight: '700' }}>
                                👤 {user.name}
                            </Link>

                            <span onClick={handleLogout} style={{ cursor: 'pointer', color: 'red', fontSize: '12px' }}>Logout</span>
                        </div>
                    ) : (
                        <Link to="/login" style={{ textDecoration: 'none', color: '#333' }}>Login</Link>
                    )}

                    <Link to="/cart" style={{ textDecoration: 'none', color: '#333', position: 'relative' }}>
                        🛒 Cart
                        {totalCount > 0 && (
                            <span style={{ position: 'absolute', top: '-10px', right: '-10px', background: '#ff6a00', color: '#fff', borderRadius: '50%', padding: '2px 6px', fontSize: '10px' }}>{totalCount}</span>
                        )}
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Header;