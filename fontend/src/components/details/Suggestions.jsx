import React, { useEffect, useState } from 'react';
import api from '../../api/config';
import { Link } from 'react-router-dom';

const Suggestions = () => {
    const [items, setItems] = useState([]);

    useEffect(() => {
        api.get('/search?q=trending').then(res => setItems(res.data.slice(0, 6)));
    }, []);

    return (
        <div style={{ marginTop: '20px' }}>
            <h4 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px', marginBottom: '15px' }}>Suggestions</h4>
            {items.map(item => (
                <Link key={item.id} to={`/product/${item.id}`} style={itemRow}>
                    <img src={item.pic} width="50" height="50" style={{ borderRadius: '4px' }} alt="" />
                    <div style={{ flex: 1 }}>
                        <div style={itemTitle}>{item.title.substring(0, 30)}...</div>
                        <div style={{ color: '#ff6a00', fontWeight: 'bold' }}>${item.price}</div>
                    </div>
                </Link>
            ))}
        </div>
    );
};

const itemRow = { display: 'flex', gap: '10px', marginBottom: '15px', textDecoration: 'none', color: '#333' };
const itemTitle = { fontSize: '12px', height: '32px', overflow: 'hidden' };

export default Suggestions;