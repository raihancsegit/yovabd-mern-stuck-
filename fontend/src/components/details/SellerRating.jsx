import React from 'react';

const SellerRating = ({ vendor, score }) => {
    const percentage = (score / 20) * 100; // ধরি ২০ এ স্কোর দেয়

    return (
        <div style={container}>
            <div style={circleBox}>
                <svg width="80" height="80">
                    <circle cx="40" cy="40" r="35" stroke="#eee" strokeWidth="5" fill="none" />
                    <circle cx="40" cy="40" r="35" stroke="#ff6a00" strokeWidth="5" fill="none"
                        strokeDasharray={220} strokeDashoffset={220 - (220 * percentage) / 100}
                        strokeLinecap="round" transform="rotate(-90 40 40)" />
                </svg>
                <div style={percentageText}>{Math.round(percentage)}%</div>
            </div>
            <div style={{ flex: 1 }}>
                <h4 style={{ margin: 0 }}>Seller: {vendor}</h4>
                <div style={{ color: '#ffb400', fontSize: '14px', margin: '5px 0' }}>⭐⭐⭐⭐⭐ 5/5</div>
                <button style={visitBtn}>Visit Seller Store</button>
            </div>
        </div>
    );
};

const container = { display: 'flex', alignItems: 'center', gap: '20px', padding: '20px', border: '1px solid #eee', borderRadius: '8px', marginBottom: '20px', background: '#fff' };
const circleBox = { position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' };
const percentageText = { position: 'absolute', fontWeight: 'bold', fontSize: '16px', color: '#333' };
const visitBtn = { padding: '6px 15px', background: '#008296', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' };

export default SellerRating;