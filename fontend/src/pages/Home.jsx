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
        <div className="pb-24 bg-gray-50 min-h-screen">

            {/* --- ১. যদি সার্চ না করা থাকে (Default Home View) --- */}
            {!query && (
                <div className="space-y-10">
                    <Hero onSearch={onSearch} />
                    <CollectionGrid onSearch={onSearch} />
                    <NewsTabs />

                    {/* ক্যাটাগরি সেকশনসমূহ */}
                    <div className="space-y-12">
                        <HomeCategoryRow title="Men's Casual Leather Shoes" keyword="Men's Casual Leather Shoes" />
                        <HomeCategoryRow title="Men's Cashmere Sweater" keyword="Men's Cashmere Sweater" />
                        <HomeCategoryRow title="Women's Bags Collection" keyword="Women's Bags" />

                        {/* অতিরিক্ত প্রফেশনাল সেকশন */}
                        <HomeCategoryRow title="Men's Cardigan & Hoodies" keyword="Men's Cardigan" />
                        <HomeCategoryRow title="Smart Electronic Gadgets" keyword="Smart Gadgets" />
                        <HomeCategoryRow title="Stylish Watches" keyword="Luxury Watch" />
                    </div>
                </div>
            )}

            {/* --- ২. যদি সার্চ করা হয় (Search Results View) --- */}
            {query && (
                <div className="max-w-[1320px] mx-auto px-4 mt-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                        <h3 className="text-2xl font-bold text-gray-800">
                            Results for: <span className="text-primary">"{query}"</span>
                        </h3>
                        <button
                            onClick={() => onSearch("")}
                            className="w-fit px-5 py-2 bg-white border border-gray-300 rounded-lg text-sm font-semibold hover:bg-gray-50 transition"
                        >
                            ← Back to Home
                        </button>
                    </div>

                    {/* টেইলউইন্ড স্টাইলড ফিল্টার বার */}
                    <div className="mb-10">
                        <FilterBar
                            setSort={setSort}
                            currentSort={currentSort}
                            tempMin={tempMin}
                            setTempMin={setTempMin}
                            tempMax={tempMax}
                            setTempMax={setTempMax}
                            tempMinVol={tempMinVol}
                            setTempMinVol={setTempMinVol}
                            handleApply={() => onPriceFilter(tempMin, tempMax, tempMinVol)}
                            handleReset={() => onSearch("")}
                        />
                    </div>

                    {/* লোডিং স্পিনার */}
                    {loading && (
                        <div className="flex flex-col items-center justify-center py-20">
                            <div className="w-12 h-12 border-4 border-gray-200 border-t-primary rounded-full animate-spin"></div>
                            <p className="mt-4 text-primary font-bold">Searching 1688 Database...</p>
                        </div>
                    )}

                    {/* এরর মেসেজ */}
                    {error && !loading && (
                        <div className="bg-red-50 text-red-600 p-6 rounded-xl border border-red-100 text-center my-10">
                            {error}
                        </div>
                    )}

                    {/* প্রোডাক্ট গ্রিড - রেসপন্সিভ ৫ কলাম */}
                    <div className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 transition-opacity duration-300 ${loading ? 'opacity-30' : 'opacity-100'}`}>
                        {products.map(p => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Home;