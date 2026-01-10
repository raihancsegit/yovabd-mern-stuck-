import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity } from '../store/cartSlice';
import { Link } from 'react-router-dom';

const Cart = () => {
    const cartItems = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();

    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

    if (cartItems.length === 0) return (
        <div className="container flex flex-col items-center justify-center py-32 text-center">
            <div className="text-7xl mb-4">🛒</div>
            <h2 className="text-2xl font-bold text-gray-800">Your Cart is Empty</h2>
            <p className="text-gray-500 mb-8">Add some items to your cart to see them here.</p>
            <Link to="/">
                <button className="bg-primary text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-orange-600 transition-all uppercase tracking-wider">
                    Continue Shopping
                </button>
            </Link>
        </div>
    );

    return (
        <div className="container py-10">
            <h2 className="text-2xl font-black text-gray-800 mb-8 border-l-4 border-primary pl-4 uppercase tracking-tight">Shopping Cart</h2>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Left Side: Cart Items Table */}
                <div className="flex-[2] bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="border-b border-gray-100 text-gray-400 text-[11px] uppercase tracking-widest font-bold bg-gray-50">
                                    <th className="text-left p-6">Product Details</th>
                                    <th className="text-center p-6">Unit Price</th>
                                    <th className="text-center p-6">Quantity</th>
                                    <th className="text-right p-6">Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cartItems.map((item) => (
                                    <tr key={item.skuId} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                                        <td className="p-6 flex items-center gap-4 min-w-[300px]">
                                            <img src={item.pic} className="w-20 h-20 rounded-lg object-cover border border-gray-100 shadow-sm" alt={item.title} />
                                            <div className="flex flex-col gap-1">
                                                <div className="text-sm font-bold text-gray-800 line-clamp-1">{item.title}</div>
                                                <small className="text-primary font-semibold bg-orange-50 px-2 py-0.5 rounded w-fit text-[10px] uppercase">{item.variation}</small>
                                                <button
                                                    onClick={() => dispatch(removeFromCart(item.skuId))}
                                                    className="text-red-500 text-xs font-bold hover:underline mt-2 text-left w-fit"
                                                >
                                                    Remove Item
                                                </button>
                                            </div>
                                        </td>
                                        <td className="p-6 text-center text-sm font-semibold text-gray-600">
                                            ${item.price.toFixed(2)}
                                        </td>
                                        <td className="p-6 text-center">
                                            <div className="inline-flex items-center border border-gray-200 rounded-lg bg-white overflow-hidden shadow-sm">
                                                <button onClick={() => dispatch(updateQuantity({ skuId: item.skuId, qty: item.qty - 1 }))} className="px-3 py-1 bg-gray-50 hover:bg-gray-200 transition-colors">-</button>
                                                <span className="w-10 font-black text-gray-800 text-sm">{item.qty}</span>
                                                <button onClick={() => dispatch(updateQuantity({ skuId: item.skuId, qty: item.qty + 1 }))} className="px-3 py-1 bg-gray-50 hover:bg-gray-200 transition-colors text-primary">+</button>
                                            </div>
                                        </td>
                                        <td className="p-6 text-right font-black text-primary text-base">
                                            ${(item.price * item.qty).toFixed(2)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Right Side: Summary Card */}
                <div className="flex-[0.8] h-fit sticky top-24">
                    <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                        <h3 className="text-lg font-black text-gray-800 mb-6 border-b border-gray-100 pb-4">Order Summary</h3>

                        <div className="space-y-4 mb-8 text-sm font-medium">
                            <div className="flex justify-between text-gray-500">
                                <span>Subtotal Items</span>
                                <span className="text-gray-800">{cartItems.length} Variations</span>
                            </div>
                            <div className="flex justify-between text-gray-500">
                                <span>Weight Estimate</span>
                                <span className="text-gray-800">N/A</span>
                            </div>
                        </div>

                        <hr className="border-gray-100 mb-6" />

                        <div className="flex justify-between items-center mb-2">
                            <span className="text-gray-500 font-bold">Total Cost</span>
                            <span className="text-3xl font-black text-primary leading-none">${subtotal.toFixed(2)}</span>
                        </div>
                        <p className="text-[10px] text-gray-400 mb-8 italic">
                            * Prices are in USDT. International shipping will be added later when arrived at BD warehouse.
                        </p>

                        <Link to="/checkout" className="no-underline">
                            <button className="w-full bg-primary text-white py-4 rounded-xl font-black text-base shadow-lg shadow-orange-200 hover:bg-orange-600 transition-all active:scale-95">
                                PROCEED TO CHECKOUT
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;