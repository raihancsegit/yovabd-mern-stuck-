import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import api from '../api/config';
import { clearCart } from '../store/cartSlice';

const Checkout = () => {
    const cart = useSelector((state) => state.cart);
    const [address, setAddress] = useState({ fullName: '', phone: '', city: '', address: '' });
    const [paymentMethod, setPaymentMethod] = useState('usdt');
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const totalPrice = cart.items.reduce((acc, item) => acc + item.price * item.qty, 0);

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        if (!token) {
            alert("Please login first!");
            return navigate('/login');
        }

        try {
            const orderData = {
                orderItems: cart.items,
                shippingAddress: address,
                totalPrice: totalPrice,
                paymentMethod: paymentMethod
            };

            await api.post('/orders', orderData, {
                headers: { Authorization: `Bearer ${token}` }
            });

            alert("🎉 Order Placed Successfully!");
            dispatch(clearCart());
            navigate('/');
        } catch (err) {
            alert("Order failed. Make sure you are logged in correctly.");
        }
    };

    return (
        <div className="container" style={{ marginTop: '40px', display: 'flex', gap: '30px', flexWrap: 'wrap', paddingBottom: '100px' }}>
            <div style={{ flex: 1.6 }}>
                <div style={cardStyle}>
                    <h3 style={{ marginBottom: '25px', borderLeft: '4px solid #ff6a00', paddingLeft: '15px' }}>1. Shipping Address</h3>
                    <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <input type="text" placeholder="Full Name" required onChange={e => setAddress({ ...address, fullName: e.target.value })} style={inpStyle} />
                        <input type="text" placeholder="Phone Number" required onChange={e => setAddress({ ...address, phone: e.target.value })} style={inpStyle} />
                        <input type="text" placeholder="City / District" required onChange={e => setAddress({ ...address, city: e.target.value })} style={inpStyle} />
                        <input type="text" placeholder="Full Address (Area/Street/House)" required onChange={e => setAddress({ ...address, address: e.target.value })} style={inpStyle} />
                    </form>
                </div>

                <div style={{ ...cardStyle, marginTop: '25px' }}>
                    <h3 style={{ marginBottom: '25px', borderLeft: '4px solid #ff6a00', paddingLeft: '15px' }}>2. Payment Method</h3>
                    <div style={{ display: 'flex', gap: '20px' }}>
                        <div onClick={() => setPaymentMethod('usdt')} style={{ ...payBox, borderColor: paymentMethod === 'usdt' ? '#ff6a00' : '#eee', background: paymentMethod === 'usdt' ? '#fff7f2' : '#fff' }}>
                            <span style={{ fontSize: '24px' }}>💰</span>
                            <span style={{ fontWeight: 'bold' }}>USDT (TRC20)</span>
                        </div>
                        <div onClick={() => setPaymentMethod('bkash')} style={{ ...payBox, borderColor: paymentMethod === 'bkash' ? '#ff6a00' : '#eee', background: paymentMethod === 'bkash' ? '#fff7f2' : '#fff' }}>
                            <span style={{ fontSize: '24px' }}>📱</span>
                            <span style={{ fontWeight: 'bold' }}>bKash / Nagad</span>
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ flex: 0.9 }}>
                <div style={cardStyle}>
                    <h3 style={{ marginBottom: '20px' }}>Final Review</h3>
                    <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                        {cart.items.map(item => (
                            <div key={item.skuId} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '13px' }}>
                                <div style={{ flex: 1 }}>{item.qty}x {item.title.substring(0, 25)}...</div>
                                <div style={{ fontWeight: 'bold' }}>${(item.price * item.qty).toFixed(2)}</div>
                            </div>
                        ))}
                    </div>
                    <hr style={{ margin: '20px 0', border: 'none', borderTop: '1px solid #eee' }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '20px', fontWeight: 'bold', color: '#ff6a00' }}>
                        <span>Total Pay:</span>
                        <span>${totalPrice.toFixed(2)}</span>
                    </div>
                    <button onClick={handlePlaceOrder} style={placeOrderBtn}>CONFIRM ORDER</button>
                </div>
            </div>
        </div>
    );
};

const cardStyle = { background: '#fff', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: '1px solid #f0f0f0' };
const inpStyle = { padding: '14px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '14px', outline: 'none' };
const payBox = { flex: 1, padding: '20px', border: '2px solid #eee', borderRadius: '10px', cursor: 'pointer', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '10px', transition: '0.3s' };
const placeOrderBtn = { width: '100%', padding: '18px', background: '#ff6a00', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '18px', marginTop: '25px', boxShadow: '0 4px 15px rgba(255,106,0,0.3)' };

export default Checkout;