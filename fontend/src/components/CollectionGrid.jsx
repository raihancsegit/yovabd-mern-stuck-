import React from 'react';

const CollectionGrid = ({ onSearch }) => {
    const collections = [
        { title: "Shoes For All", items: ["Sneakers", "Ladies Shoes", "Formal Shoes", "High Heels"] },
        { title: "Huge Collection Of Bags", items: ["Purse", "Hand Bags", "Backpacks", "Wallet"] },
        { title: "Stylish Jewelry", items: ["Necklace", "Earrings", "Rings", "Bracelets"] },
        { title: "Unique Watches", items: ["Mens Watch", "Women Watch", "Smart Watch", "Vintage Watch"] }
    ];

    return (
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '30px' }}>
            {collections.map((col, i) => (
                <div key={i} style={colCard}>
                    <h4 style={colTitle}>{col.title}</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                        {col.items.map(item => (
                            <div key={item} onClick={() => onSearch(item)} style={subItem}>
                                <div style={imgPlaceholder}>📦</div>
                                <span style={{ fontSize: '12px', marginTop: '5px' }}>{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

const colCard = { background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #eee' };
const colTitle = { fontSize: '15px', color: '#008296', marginBottom: '15px', borderBottom: '1px solid #f4f4f4', paddingBottom: '10px' };
const subItem = { display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', padding: '10px', borderRadius: '5px', transition: '0.2s' };
const imgPlaceholder = { width: '100%', height: '80px', background: '#f9f9f9', borderRadius: '5px', display: 'flex', alignItems: 'center', justifyContent: 'center' };

export default CollectionGrid;