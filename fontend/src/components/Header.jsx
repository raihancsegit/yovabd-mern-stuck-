import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
const Header = ({ onSearch }) => {
    const cartItems = useSelector(state => state.cart.items);
    const totalCount = cartItems.reduce((acc, item) => acc + item.qty, 0);
    const [query, setQuery] = useState("");
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem('user'));
    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    const handleSearchClick = () => {
        if (query.trim()) {
            onSearch(query);
            navigate('/'); // সার্চ করলে সব সময় হোম পেজে নিয়ে যাবে
        }
    };

    return (
        <header style={{ width: '100%', backgroundColor: '#fff', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', position: 'sticky', top: 0, zIndex: 1000 }}>
            <div style={{ backgroundColor: '#ff6a00', color: '#fff', textAlign: 'center', padding: '5px 0', fontSize: '13px' }}>
                YouvaBD - Quality Products from China (USDT)
            </div>

            <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '15px 0' }}>
                <Link to="/" style={{ textDecoration: 'none' }}>
                    <div style={{ fontSize: '28px', fontWeight: '900', color: '#ff6a00' }}>YouvaBD</div>
                </Link>

                <div style={{ flex: 1, display: 'flex', position: 'relative', maxWidth: '600px', margin: '0 20px' }}>
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSearchClick()}
                        style={{ width: '100%', padding: '12px 20px', borderRadius: '30px', border: '2px solid #ff6a00', outline: 'none' }}
                    />
                    <button
                        onClick={handleSearchClick}
                        style={{ position: 'absolute', right: '5px', top: '5px', bottom: '5px', padding: '0 25px', backgroundColor: '#ff6a00', color: '#fff', border: 'none', borderRadius: '25px', cursor: 'pointer', fontWeight: 'bold' }}
                    >
                        SEARCH
                    </button>
                </div>

                <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                    {user ? (
                        <div style={{ cursor: 'pointer' }} onClick={handleLogout}>
                            👤 {user.name} (Logout)
                        </div>
                    ) : (
                        <Link to="/login" style={{ textDecoration: 'none', color: '#333' }}>👤 Login</Link>
                    )}
                    <Link to="/cart" style={{ textDecoration: 'none', color: '#333', position: 'relative' }}>
                        🛒 <br />
                        <span style={{ fontSize: '11px', fontWeight: 'bold' }}>Cart</span>
                        {totalCount > 0 && (
                            <span style={{ position: 'absolute', top: '-8px', right: '-10px', background: '#ff6a00', color: '#fff', borderRadius: '50%', padding: '2px 6px', fontSize: '10px', fontWeight: '900' }}>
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