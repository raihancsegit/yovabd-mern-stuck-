import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';

const Home = ({ products, loading, error, setSort, onPriceFilter, currentSort }) => {
    // লোকাল স্টেট শুধু ইনপুট বক্সের ভ্যালু ধরে রাখার জন্য
    const [tempMin, setTempMin] = useState('');
    const [tempMax, setTempMax] = useState('');

    const handleApplyFilter = () => {
        onPriceFilter(tempMin, tempMax);
    };

    return (
        <div className="container" style={{ marginTop: '30px', paddingBottom: '50px' }}>

            {/* --- ফিল্টার বার --- */}
            {(products.length > 0 || loading) && (
                <div style={filterBarStyle}>
                    {/* Sorting Dropdown */}
                    <div style={filterItem}>
                        <span style={labelStyle}>Sort By:</span>
                        <select
                            value={currentSort}
                            onChange={(e) => setSort(e.target.value)}
                            style={selectStyle}
                        >
                            <option value="Popularity:Desc">Best Selling</option>
                            <option value="Price:Asc">Price: Low to High</option>
                            <option value="Price:Desc">Price: High to Low</option>
                            <option value="Newest:Desc">New Arrivals</option>
                        </select>
                    </div>

                    {/* Price Range Inputs */}
                    <div style={filterItem}>
                        <span style={labelStyle}>Price ($):</span>
                        <input
                            type="number"
                            placeholder="Min"
                            value={tempMin}
                            onChange={(e) => setTempMin(e.target.value)}
                            style={inputStyle}
                        />
                        <span style={{ color: '#ccc' }}>-</span>
                        <input
                            type="number"
                            placeholder="Max"
                            value={tempMax}
                            onChange={(e) => setTempMax(e.target.value)}
                            style={inputStyle}
                        />

                        {/* 🔥 ফিল্টার বাটন */}
                        <button onClick={handleApplyFilter} style={applyBtnStyle}>
                            Apply
                        </button>
                    </div>
                </div>
            )}

            {/* লোডিং ও এরর */}
            {loading && <div style={{ textAlign: 'center', padding: '50px' }}><div className="spinner"></div></div>}
            {error && !loading && <div style={{ textAlign: 'center', color: 'red', padding: '20px' }}>{error}</div>}

            {!loading && products.length === 0 && !error && (
                <div style={{ textAlign: 'center', marginTop: '100px', color: '#bbb' }}>
                    <h2 style={{ fontSize: '50px' }}>🔎</h2>
                    <h3>Search for products from 1688</h3>
                </div>
            )}

            {/* প্রোডাক্ট গ্রিড */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: '20px',
                opacity: loading ? 0.5 : 1,
                transition: '0.3s'
            }}>
                {products.map(p => (
                    <ProductCard key={p.id} product={p} />
                ))}
            </div>
        </div>
    );
};

// --- স্টাইল অবজেক্ট ---
const filterBarStyle = {
    display: 'flex', gap: '30px', backgroundColor: '#fff', padding: '15px 25px',
    borderRadius: '8px', marginBottom: '30px', alignItems: 'center',
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)', border: '1px solid #eee', flexWrap: 'wrap'
};
const filterItem = { display: 'flex', alignItems: 'center', gap: '10px' };
const labelStyle = { fontSize: '14px', fontWeight: '600', color: '#555' };
const selectStyle = { padding: '10px', borderRadius: '5px', border: '1px solid #ddd', outline: 'none', background: '#f9f9f9' };
const inputStyle = { padding: '10px', borderRadius: '5px', border: '1px solid #ddd', width: '80px', outline: 'none' };
const applyBtnStyle = {
    padding: '10px 20px', backgroundColor: '#ff6a00', color: '#fff',
    border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer', transition: '0.2s'
};

export default Home;