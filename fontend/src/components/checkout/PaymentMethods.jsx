import React from 'react';

const PaymentMethods = ({ selected, onChange }) => {
    const methods = [
        {
            id: 'card',
            title: 'Credit / Debit Card',
            icon: '💳',
            desc: 'Pay securely using your Visa, Mastercard, or American Express. Powered by Stripe.',
            fields: (
                <div style={fieldBox}>
                    <input type="text" placeholder="Card Number" style={inpStyle} />
                    <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                        <input type="text" placeholder="MM/YY" style={inpStyle} />
                        <input type="password" placeholder="CVV" style={inpStyle} />
                    </div>
                </div>
            )
        },
        {
            id: 'usdt',
            title: 'USDT (TRC20)',
            icon: '🪙',
            desc: 'Transfer the total amount to our TRC20 wallet address. Send exact USDT.',
            fields: (
                <div style={fieldBox}>
                    <p style={{ fontSize: '12px', color: '#ff6a00' }}>Address: <strong>TXXXXXXXXXXXXXXX</strong></p>
                    <input type="text" placeholder="Transaction ID / Hash" style={inpStyle} />
                </div>
            )
        },
        {
            id: 'cod',
            title: 'Cash on Delivery',
            icon: '🚚',
            desc: 'Pay with cash upon delivery. *Note: Only for products in stock in BD warehouse.',
            fields: null
        }
    ];

    return (
        <div style={{ marginTop: '20px' }}>
            {methods.map((m) => (
                <div key={m.id} style={{ border: '1px solid #eee', marginBottom: '5px', borderRadius: '5px' }}>
                    <label style={{
                        display: 'flex', alignItems: 'center', padding: '15px', cursor: 'pointer',
                        background: selected === m.id ? '#fffcf9' : '#fff'
                    }}>
                        <input
                            type="radio"
                            name="payment"
                            checked={selected === m.id}
                            onChange={() => onChange(m.id)}
                            style={{ marginRight: '15px' }}
                        />
                        <span style={{ fontWeight: 'bold', fontSize: '15px', flex: 1 }}>{m.title}</span>
                        <span>{m.icon}</span>
                    </label>

                    {selected === m.id && (
                        <div style={{ padding: '0 15px 15px 45px', fontSize: '13px', color: '#666' }}>
                            <p style={{ marginBottom: '15px' }}>{m.desc}</p>
                            {m.fields}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

const inpStyle = { padding: '10px', borderRadius: '4px', border: '1px solid #ddd', width: '100%', fontSize: '13px' };
const fieldBox = { padding: '15px', background: '#f9f9f9', borderRadius: '5px' };

export default PaymentMethods;