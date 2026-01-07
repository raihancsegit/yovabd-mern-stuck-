import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import api from '../api/config';
import { clearCart } from '../store/cartSlice';

const Checkout = () => {
    const cart = useSelector((state) => state.cart);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({ phone: '', fullName: '', city: '', postCode: '', address: '', note: '' });
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [agreed, setAgreed] = useState(false);

    // কুপন কোড স্টেট
    const [coupon, setCoupon] = useState('');
    const [discount, setDiscount] = useState(0);

    const subTotal = cart.items.reduce((acc, item) => acc + item.price * item.qty, 0);

    // ১. ডাইনামিক শিপিং মেথড রিড করা (কার্টের প্রথম আইটেম থেকে)
    const selectedShipping = cart.items[0]?.shippingMethod === 'sea' ? 'By Sea (45-60 Days)' : 'By Air (12-15 Days)';

    // ২. কুপন এপ্লাই ফাংশন (Example: YOUVA10 দিলে ১০ ডলার ডিসকাউন্ট)
    const applyCoupon = () => {
        if (coupon === 'YOUVA10') {
            setDiscount(10);
            alert("Coupon Applied! You got $10 discount.");
        } else {
            alert("Invalid Coupon Code");
            setDiscount(0);
        }
    };

    const totalPrice = subTotal - discount;

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        if (!agreed) return alert("Please agree to terms.");
        const token = localStorage.getItem('token');
        if (!token) return navigate('/login');

        try {
            const orderData = {
                orderItems: cart.items,
                shippingAddress: formData,
                orderNote: formData.note,
                subTotal,
                discount,
                totalPrice,
                paymentMethod,
                shippingMethod: selectedShipping // ডাটাবেসে সেভ হবে
            };

            await api.post('/orders', orderData, { headers: { Authorization: `Bearer ${token}` } });
            alert("🎉 Order Placed!");
            dispatch(clearCart());
            navigate('/dashboard');
        } catch (err) { alert("Checkout failed."); }
    };

    return (
        <div style={{ backgroundColor: '#f4f7f6', minHeight: '100vh', padding: '40px 0' }}>
            <div className="container" style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>

                {/* বাম পাশের ফরম (Receiver Info) */}
                <div style={{ flex: 2, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div style={cardStyle}>
                        <h3 style={sectionTitle}>1. Contact Information</h3>
                        <input type="text" placeholder="Phone Number *" onChange={e => setFormData({ ...formData, phone: e.target.value })} style={inputStyle} />
                    </div>

                    <div style={cardStyle}>
                        <h3 style={sectionTitle}>2. Receiver Information</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '15px' }}>
                            <input type="text" placeholder="Full Name *" onChange={e => setFormData({ ...formData, fullName: e.target.value })} style={inputStyle} />
                            <input type="text" placeholder="Area / Street Address *" onChange={e => setFormData({ ...formData, address: e.target.value })} style={inputStyle} />
                            <input type="text" placeholder="District / Town *" onChange={e => setFormData({ ...formData, city: e.target.value })} style={inputStyle} />
                            <input type="text" placeholder="Postcode / ZIP *" onChange={e => setFormData({ ...formData, postCode: e.target.value })} style={inputStyle} />
                        </div>
                    </div>

                    <div style={cardStyle}>
                        <h3 style={sectionTitle}>3. Additional Note (Optional)</h3>
                        <textarea placeholder="Order instructions..." onChange={e => setFormData({ ...formData, note: e.target.value })} style={{ ...inputStyle, height: '80px', paddingTop: '10px' }} />
                    </div>
                </div>

                {/* ডান পাশের সামারি (Price & Coupon) */}
                <div style={{ flex: 1, minWidth: '320px' }}>
                    <div style={{ ...cardStyle, position: 'sticky', top: '100px' }}>
                        <h3 style={{ marginBottom: '20px' }}>Order Summary</h3>

                        <div style={summaryRow}><span>Subtotal:</span> <strong>${subTotal.toFixed(2)}</strong></div>

                        {/* ডাইনামিক শিপিং টেক্সট */}
                        <div style={summaryRow}>
                            <span>Shipping Method:</span>
                            <span style={{ color: '#008296', fontWeight: 'bold' }}>{selectedShipping}</span>
                        </div>

                        {/* কুপন কোড সেকশন */}
                        <div style={{ marginTop: '20px', padding: '15px', background: '#f9f9f9', borderRadius: '8px' }}>
                            <label style={{ fontSize: '12px', color: '#666' }}>Have a coupon?</label>
                            <div style={{ display: 'flex', gap: '5px', marginTop: '5px' }}>
                                <input type="text" placeholder="Enter code" value={coupon} onChange={e => setCoupon(e.target.value)} style={{ ...inputStyle, padding: '8px' }} />
                                <button onClick={applyCoupon} style={applyBtn}>APPLY</button>
                            </div>
                        </div>

                        {discount > 0 && (
                            <div style={{ ...summaryRow, marginTop: '15px', color: 'green' }}>
                                <span>Discount:</span> <strong>-${discount.toFixed(2)}</strong>
                            </div>
                        )}

                        <hr style={hrStyle} />
                        <div style={{ ...summaryRow, fontSize: '22px', color: '#ff6a00' }}>
                            <span>Total:</span> <strong>${totalPrice.toFixed(2)}</strong>
                        </div>

                        {/* পেমেন্ট মেথড */}
                        <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <label style={payLabel}><input type="radio" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} /> Credit/Debit Card 💳</label>
                            <label style={payLabel}><input type="radio" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} /> Cash on Delivery 🚚</label>
                        </div>

                        <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
                            <input type="checkbox" checked={agreed} onChange={() => setAgreed(!agreed)} />
                            <small>I agree to terms and conditions *</small>
                        </div>

                        <button onClick={handlePlaceOrder} style={confirmBtn}>PLACE ORDER</button>
                    </div>
                </div>

            </div>
        </div>
    );
};

// --- Styles ---
const cardStyle = { background: '#fff', padding: '25px', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #eee' };
const sectionTitle = { fontSize: '15px', fontWeight: 'bold', textTransform: 'uppercase', color: '#333', borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' };
const inputStyle = { width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #ddd', outline: 'none', fontSize: '14px' };
const summaryRow = { display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '14px' };
const hrStyle = { border: 'none', borderTop: '1px solid #eee', margin: '15px 0' };
const payLabel = { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', cursor: 'pointer', padding: '10px', background: '#f8fafc', borderRadius: '6px' };
const applyBtn = { padding: '0 15px', background: '#333', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '12px' };
const confirmBtn = { width: '100%', marginTop: '20px', padding: '15px', background: '#ff6a00', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' };

export default Checkout;