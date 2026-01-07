import React, { useState } from 'react';

const NewsTabs = () => {
    const [active, setActive] = useState('Latest');
    const tabs = ['Latest', 'Offer', 'Shipment', 'Review', 'Guideline'];

    return (
        <div className="container" style={{ marginTop: '40px' }}>
            <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '15px' }}>
                {tabs.map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActive(tab)}
                        style={{
                            padding: '10px 20px', borderRadius: '25px', border: '1px solid #ddd',
                            background: active === tab ? '#008296' : '#fff',
                            color: active === tab ? '#fff' : '#444',
                            cursor: 'pointer', fontWeight: 'bold', fontSize: '13px'
                        }}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* স্যাম্পল অফার কার্ড */}
            <div style={{ background: '#fff', padding: '20px', borderRadius: '10px', border: '1px solid #eee', display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div style={{ flex: 1, background: '#f0f0f0', height: '150px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Banner for {active}</div>
                <div style={{ flex: 1, background: '#f0f0f0', height: '150px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Banner 2 for {active}</div>
            </div>
        </div>
    );
};

export default NewsTabs;