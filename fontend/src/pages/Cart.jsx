import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity } from '../store/cartSlice';
import { Link } from 'react-router-dom';

const Cart = () => {
    const cartItems = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();

    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

    if (cartItems.length === 0) return (
        <div className="container" style={{ textAlign: 'center', padding: '100px' }}>
            <h2 style={{ fontSize: '50px' }}>🛒</h2>
            <h2>Your Cart is Empty</h2>
            <Link to="/"><button style={btnStyle}>Continue Shopping</button></Link>
        </div>
    );

    return (
        <div className="container" style={{ marginTop: '40px', paddingBottom: '100px' }}>
            <h2 style={{ marginBottom: '30px', fontWeight: '800', color: '#333' }}>Shopping Cart</h2>

            <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
                <div style={{ flex: 2, background: '#fff', borderRadius: '8px', padding: '25px', boxShadow: '0 2px 15px rgba(0,0,0,0.05)' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid #f4f4f4', color: '#888', fontSize: '13px', textTransform: 'uppercase' }}>
                                <th style={{ textAlign: 'left', paddingBottom: '15px' }}>Product Details</th>
                                <th style={{ textAlign: 'center', paddingBottom: '15px' }}>Unit Price</th>
                                <th style={{ textAlign: 'center', paddingBottom: '15px' }}>Quantity</th>
                                <th style={{ textAlign: 'right', paddingBottom: '15px' }}>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cartItems.map((item) => (
                                <tr key={item.skuId} style={{ borderBottom: '1px solid #f9f9f9' }}>
                                    <td style={{ padding: '20px 0', display: 'flex', alignItems: 'center', gap: '15px' }}>
                                        <img src={item.pic} width="70" height="70" style={{ borderRadius: '5px', objectFit: 'cover', border: '1px solid #eee' }} />
                                        <div>
                                            <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#333' }}>{item.title.substring(0, 40)}...</div>
                                            <small style={{ color: '#ff6a00', fontWeight: '500' }}>{item.variation}</small> <br />
                                            <button onClick={() => dispatch(removeFromCart(item.skuId))} style={{ border: 'none', background: 'none', color: '#ff4d4d', fontSize: '12px', cursor: 'pointer', marginTop: '5px', padding: 0 }}>Remove Item</button>
                                        </div>
                                    </td>
                                    <td style={{ textAlign: 'center' }}>${item.price.toFixed(2)}</td>
                                    <td style={{ textAlign: 'center' }}>
                                        <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '4px' }}>
                                            <button onClick={() => dispatch(updateQuantity({ skuId: item.skuId, qty: item.qty - 1 }))} style={qtyBtnStyle}>-</button>
                                            <span style={{ width: '40px', fontWeight: 'bold' }}>{item.qty}</span>
                                            <button onClick={() => dispatch(updateQuantity({ skuId: item.skuId, qty: item.qty + 1 }))} style={qtyBtnStyle}>+</button>
                                        </div>
                                    </td>
                                    <td style={{ textAlign: 'right', fontWeight: 'bold', color: '#ff6a00', fontSize: '16px' }}>
                                        ${(item.price * item.qty).toFixed(2)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Summary Card */}
                <div style={{ flex: 0.8, minWidth: '300px', background: '#fff', padding: '30px', borderRadius: '8px', height: 'fit-content', boxShadow: '0 5px 20px rgba(0,0,0,0.05)', border: '1px solid #eee' }}>
                    <h3 style={{ marginBottom: '25px', borderBottom: '1px solid #eee', paddingBottom: '15px' }}>Order Summary</h3>
                    <div style={sumRow}><span>Subtotal Items:</span> <span>{cartItems.length}</span></div>
                    <div style={sumRow}><span>Weight Estimate:</span> <span>N/A</span></div>
                    <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '20px 0' }} />
                    <div style={{ ...sumRow, fontSize: '22px', fontWeight: '900', color: '#ff6a00' }}>
                        <span>Total:</span> <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <p style={{ fontSize: '11px', color: '#999', marginTop: '10px' }}>* Prices are in USDT. International shipping will be added later.</p>
                    <Link to="/checkout" style={{ textDecoration: 'none' }}>
                        <button style={btnStyle}>PROCEED TO CHECKOUT</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

const qtyBtnStyle = { padding: '5px 12px', border: 'none', cursor: 'pointer', background: '#f5f5f5', fontSize: '16px' };
const sumRow = { display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '15px' };
const btnStyle = { width: '100%', background: '#ff6a00', color: '#fff', padding: '16px', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', marginTop: '20px', fontSize: '16px', transition: '0.3s' };

export default Cart;