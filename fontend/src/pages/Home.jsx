import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import Hero from '../components/Hero';
import FilterBar from '../components/FilterBar';
import CollectionGrid from '../components/CollectionGrid';
import NewsTabs from '../components/NewsTabs';
import HomeCategoryRow from '../components/HomeCategoryRow';

const Home = ({ products, loading, error, setSort, onPriceFilter, currentSort, onSearch, query }) => {
    const [tempMin, setTempMin] = useState('');
    const [tempMax, setTempMax] = useState('');
    const [tempMinVol, setTempMinVol] = useState('0');

    return (
        <div style={{ paddingBottom: '100px' }}>

            {/* --- ১. যদি সার্চ না করা থাকে (Default Home) --- */}
            {!query && (
                <>
                    <Hero onSearch={onSearch} />
                    <CollectionGrid onSearch={onSearch} />
                    <NewsTabs />

                    {/* আপনি যে ক্যাটাগরিগুলো চেয়েছেন */}
                    <HomeCategoryRow title="Men's Casual Leather Shoes" keyword="Men's Casual Leather Shoes" />
                    <HomeCategoryRow title="Men's Cashmere Sweater" keyword="Men's Cashmere Sweater" />
                    <HomeCategoryRow title="Women's Bags Collection" keyword="Women's Bags" />

                    {/* অতিরিক্ত কিছু প্রফেশনাল সেকশন */}
                    <HomeCategoryRow title="Men's Cardigan & Hoodies" keyword="Men's Cardigan" />
                    <HomeCategoryRow title="Smart Electronic Gadgets" keyword="Smart Gadgets" />
                    <HomeCategoryRow title="Stylish Watches" keyword="Luxury Watch" />
                </>
            )}

            {/* --- ২. যদি সার্চ করা হয় (Search Results) --- */}
            {query && (
                <div className="container" style={{ marginTop: '30px' }}>
                    <h3 style={{ marginBottom: '25px', color: '#333' }}>Results for: "{query}"</h3>

                    <FilterBar
                        setSort={setSort} currentSort={currentSort}
                        tempMin={tempMin} setTempMin={setTempMin}
                        tempMax={tempMax} setTempMax={setTempMax}
                        tempMinVol={tempMinVol} setTempMinVol={setTempMinVol}
                        handleApply={() => onPriceFilter(tempMin, tempMax, tempMinVol)}
                        handleReset={() => onSearch("")}
                    />

                    {loading && <div style={{ textAlign: 'center', padding: '50px' }}><div className="spinner"></div></div>}

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
                        {products.map(p => <ProductCard key={p.id} product={p} />)}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Home;