import React from 'react';

const SpecTable = ({ attributes }) => {
    if (!attributes || attributes.length === 0) return <p style={{ padding: '20px' }}>No specifications found.</p>;

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1px', background: '#eee', border: '1px solid #eee' }}>
            {attributes.map((attr, i) => (
                <div key={i} style={{ display: 'flex', background: '#fff', padding: '12px' }}>
                    <div style={{ flex: 1, fontWeight: 'bold', color: '#666', fontSize: '13px' }}>{attr.PropertyName}</div>
                    <div style={{ flex: 1.5, color: '#333', fontSize: '13px' }}>{attr.Value}</div>
                </div>
            ))}
        </div>
    );
};

export default SpecTable; // এই লাইনটি নিশ্চিত করুন