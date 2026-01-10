import React, { useEffect, useState } from 'react';
import api from '../api/config';
import ProductCard from './ProductCard';

const HomeCategoryRow = ({ title, keyword }) => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        api.get(`/search?q=${keyword}`).then(res => setProducts(res.data.slice(0, 5)));
    }, [keyword]);

    return (
        <div className="container mt-12 px-4 md:px-0">
            {/* Header Section */}
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg md:text-xl font-bold text-secondary border-l-4 border-primary pl-4 uppercase tracking-tight">
                    {title}
                </h2>
                <span className="text-primary font-bold text-sm cursor-pointer hover:underline flex items-center gap-1 transition-all">
                    View All <span className="text-lg">➔</span>
                </span>
            </div>

            {/* Product Grid - Responsive (2 to 5 columns) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                {products.length > 0 ? (
                    products.map(p => <ProductCard key={p.id} product={p} />)
                ) : (
                    // Skeleton loader while loading
                    [...Array(5)].map((_, i) => (
                        <div key={i} className="h-64 bg-gray-100 rounded-xl animate-pulse"></div>
                    ))
                )}
            </div>
        </div>
    );
};

export default HomeCategoryRow;