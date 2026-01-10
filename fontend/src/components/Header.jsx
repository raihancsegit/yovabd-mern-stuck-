import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from 'axios';
import api from '../api/config';

const Header = ({ onSearch, setProducts, setLoading, setIsImageSearch }) => {
    const safeSetLoading = setLoading || (() => { });
    const safeSetProducts = setProducts || (() => { });
    const safeSetIsImageSearch = setIsImageSearch || (() => { });

    const [query, setQuery] = useState("");
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem('user'));
    const cartItems = useSelector(state => state.cart.items);
    const totalCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

    const handleSearchClick = () => {
        if (query.trim()) {
            onSearch(query);
            navigate('/');
        }
    };

    const handleLogoClick = () => { setQuery(""); onSearch(""); navigate('/'); };

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
        window.location.reload();
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        safeSetLoading(true);
        navigate('/');

        try {
            const formData = new FormData();
            formData.append('image', file);

            const IMGBB_KEY = "ffb3bf369c2524cdd3f63c75a986910b";
            const imgRes = await axios.post(`https://api.imgbb.com/1/upload?key=${IMGBB_KEY}`, formData);
            const publicUrl = imgRes.data.data.url;

            const res = await api.post('/search/image', { imageUrl: publicUrl });

            safeSetIsImageSearch(true);
            safeSetProducts(res.data);
            onSearch("Results for Uploaded Image");

        } catch (err) {
            console.error(err);
            alert("Image search failed. Try a smaller image.");
        } finally {
            safeSetLoading(false);
        }
    };

    return (
        <header className="sticky top-0 z-50 bg-white shadow-md">
            {/* Top Orange Bar */}
            <div className="bg-primary text-white text-center py-1 text-[10px] md:text-xs font-medium">
                YouvaBD - Premium China Import (USDT)
            </div>

            {/* Main Header Container */}
            <div className="container flex flex-col md:flex-row items-center justify-between py-3 gap-4">

                {/* Logo */}
                <Link to="/" onClick={handleLogoClick} className="no-underline">
                    <div className="text-3xl font-black text-primary tracking-tighter">
                        Youva<span className="text-black">BD</span>
                    </div>
                </Link>

                {/* Search Bar Wrapper */}
                <div className="flex-1 w-full max-w-2xl flex border-2 border-primary rounded-full overflow-hidden bg-gray-50 focus-within:ring-2 focus-within:ring-orange-200 transition-all">
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="flex-1 px-5 py-2 bg-transparent outline-none text-sm md:text-base placeholder-gray-400"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSearchClick()}
                    />

                    {/* Image Search Camera Icon */}
                    <label title="Search by Image" className="p-2 cursor-pointer hover:bg-gray-200 flex items-center border-l border-gray-100 transition-colors">
                        <span className="text-xl">📷</span>
                        <input type="file" hidden accept="image/*" onChange={handleImageUpload} />
                    </label>

                    {/* Search Button */}
                    <button
                        onClick={handleSearchClick}
                        className="bg-primary text-white px-6 font-bold hover:bg-orange-600 transition-colors hidden sm:block"
                    >
                        SEARCH
                    </button>
                </div>

                {/* Right Side Menu Items */}
                <div className="flex items-center gap-5 md:gap-7 text-sm font-bold text-gray-700">
                    {user ? (
                        <div className="flex items-center gap-4">
                            {user.role === 'admin' && (
                                <Link to="/admin" className="bg-gray-800 text-white px-3 py-1.5 rounded-md text-[10px] hover:bg-black no-underline transition-all">
                                    ADMIN
                                </Link>
                            )}
                            <Link to="/dashboard" className="no-underline text-gray-800 hover:text-primary transition-colors flex items-center gap-1">
                                <span className="text-lg">👤</span>
                                <span className="hidden sm:inline">{user.name.split(' ')[0]}</span>
                            </Link>
                            <span
                                onClick={handleLogout}
                                className="cursor-pointer text-red-500 hover:text-red-700 text-xs uppercase"
                            >
                                Logout
                            </span>
                        </div>
                    ) : (
                        <Link to="/login" className="no-underline text-gray-800 hover:text-primary font-bold">
                            Login
                        </Link>
                    )}

                    {/* Cart Icon with Dynamic Count Badge */}
                    <Link to="/cart" className="relative flex flex-col items-center no-underline text-gray-800 hover:text-primary group">
                        <span className="text-2xl transition-transform group-hover:scale-110">🛒</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest mt-0.5">Cart</span>
                        {totalCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] rounded-full w-5 h-5 flex items-center justify-center font-black shadow-lg animate-bounce">
                                {totalCount}
                            </span>
                        )}
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Header;