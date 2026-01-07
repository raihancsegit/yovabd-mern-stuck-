import React, { useEffect, useState } from 'react';
import api from '../api/config';
import ProductCard from './ProductCard';

const HomeCategoryRow = ({ title, keyword }) => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        api.get(`/search?q=${keyword}`).then(res => setProducts(res.data.slice(0, 5)));
    }, [keyword]);

    return (
        <div className="container" style={{ marginTop: '40px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ fontSize: '20px', color: '#008296', borderLeft: '5px solid #ff6a00', paddingLeft: '15px' }}>{title}</h2>
                <span style={{ color: '#ff6a00', cursor: 'pointer', fontWeight: 'bold' }}>View All ➔</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
                {products.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
        </div>
    );
};

export default HomeCategoryRow;