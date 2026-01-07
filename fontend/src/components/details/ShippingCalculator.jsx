import React from 'react';

const ShippingCalculator = ({ totalQty, unitPrice, shippingMethod, setShippingMethod }) => {
    // দাম যদি স্ট্রিং হিসেবে আসে তবে ফ্লোটে কনভার্ট করা হচ্ছে
    const price = parseFloat(unitPrice) || 0;
    const totalPrice = totalQty * price;
    const payNow = totalPrice * 0.5; // 50% Advance
    const payLater = totalPrice * 0.5; // 50% on Delivery

    return (
        <div style={container}>
            {/* ✈️ Premium Shipping Selection */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '25px' }}>
                <div
                    onClick={() => setShippingMethod('air')}
                    style={{ ...shipBox, borderColor: shippingMethod === 'air' ? '#008296' : '#eee', backgroundColor: shippingMethod === 'air' ? '#f0fbfc' : '#fff' }}
                >
                    <div style={{ fontSize: '24px', marginBottom: '5px' }}>✈️</div>
                    <div style={{ fontSize: '13px', fontWeight: '700', color: shippingMethod === 'air' ? '#008296' : '#333' }}>By Air</div>
                    <div style={{ fontSize: '11px', color: '#666', marginTop: '3px' }}>$6.00 - $10.00 / Kg</div>
                    {shippingMethod === 'air' && <div style={activeDot}></div>}
                </div>

                <div
                    onClick={() => setShippingMethod('sea')}
                    style={{ ...shipBox, borderColor: shippingMethod === 'sea' ? '#2c3e50' : '#eee', backgroundColor: shippingMethod === 'sea' ? '#f4f6f7' : '#fff' }}
                >
                    <div style={{ fontSize: '24px', marginBottom: '5px' }}>🚢</div>
                    <div style={{ fontSize: '13px', fontWeight: '700', color: shippingMethod === 'sea' ? '#2c3e50' : '#333' }}>By Sea</div>
                    <div style={{ fontSize: '11px', color: '#666', marginTop: '3px' }}>$1.50 - $3.50 / Kg</div>
                    {shippingMethod === 'sea' && <div style={{ ...activeDot, backgroundColor: '#2c3e50' }}></div>}
                </div>
            </div>

            {/* 📊 Price Breakdown Table */}
            <div style={calcWrapper}>
                <div style={statRow}>
                    <span style={label}>Quantity</span>
                    <span style={value}>{totalQty} Units</span>
                </div>
                <div style={statRow}>
                    <span style={label}>Product Total</span>
                    <span style={value}>${totalPrice.toFixed(2)}</span>
                </div>
                <div style={{ ...statRow, borderLeft: '4px solid #ff6a00', paddingLeft: '10px' }}>
                    <span style={{ ...label, color: '#ff6a00' }}>Pay Now (50%)</span>
                    <span style={{ ...value, color: '#ff6a00' }}>${payNow.toFixed(2)}</span>
                </div>
                <div style={statRow}>
                    <span style={label}>Pay on Delivery (50%)</span>
                    <span style={value}>${payLater.toFixed(2)} +</span>
                </div>
            </div>

            {/* 📦 Weight & Cost Summary */}
            <div style={infoBox}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '12px', color: '#777' }}>Est. Weight:</span>
                    <span style={{ fontSize: '12px', fontWeight: 'bold' }}>~ 1.00 Kg</span>
                </div>
                <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#333' }}>Shipping Charge</div>
                <div style={{ fontSize: '14px', color: '#ff6a00', fontWeight: '800', marginTop: '4px' }}>
                    {shippingMethod === 'air' ? '$6.00 - $10.00 Per Kg' : '$1.50 - $3.50 Per Kg'}
                </div>
            </div>

            {/* ⚠️ English Disclaimer */}
            <div style={disclaimerBox}>
                <strong>Note:</strong> After placing your order, our representative will contact you to confirm the final shipping cost and verify if the item can be shipped via your selected method.
                <br /><br />
                <span style={{ color: '#d32f2f', fontWeight: '500' }}>
                    *** The weight mentioned is an estimate. Actual shipping charges will be calculated based on the real weight after the product arrives at our Bangladesh warehouse.
                </span>
            </div>
        </div>
    );
};

// --- Modern Styles ---
const container = { background: '#fff' };
const shipBox = {
    position: 'relative', flex: 1, padding: '15px 10px', borderRadius: '10px', border: '2px solid #eee',
    cursor: 'pointer', textAlign: 'center', transition: 'all 0.3s ease', boxShadow: '0 2px 5px rgba(0,0,0,0.02)'
};
const activeDot = {
    position: 'absolute', top: '8px', right: '8px', width: '8px', height: '8px',
    backgroundColor: '#008296', borderRadius: '50%'
};
const calcWrapper = { border: '1px solid #f0f0f0', borderRadius: '8px', padding: '5px 15px', marginBottom: '20px' };
const statRow = { display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #f9f9f9' };
const label = { fontSize: '13px', color: '#666', fontWeight: '500' };
const value = { fontSize: '14px', fontWeight: '700', color: '#333' };
const infoBox = { padding: '15px', background: '#fcfcfc', borderRadius: '8px', border: '1px dashed #ddd' };
const disclaimerBox = { marginTop: '20px', fontSize: '11px', color: '#888', lineHeight: '1.6', textAlign: 'left' };

export default ShippingCalculator;