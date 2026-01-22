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

    // ১. ডাইনামিক শিপিং মেথড রিড করা
    const selectedShipping = cart.items[0]?.shippingMethod === 'sea' ? 'By Sea (45-60 Days)' : 'By Air (12-15 Days)';

    // ২. কুপন এপ্লাই ফাংশন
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
        if (!agreed) return alert("Please agree to terms and conditions.");
        
        const token = localStorage.getItem('token');
        if (!token) {
            alert("Please login to place your order.");
            return navigate('/login');
        }

        try {
            // আইটেমগুলো ম্যাপ করা হচ্ছে যাতে ভেন্ডর ইনফো ঠিক থাকে
            const formattedItems = cart.items.map(item => ({
                title: item.title,
                qty: item.qty,
                pic: item.pic,
                price: item.price,
                variation: item.variation,
                skuId: item.skuId,
                vendorName: item.vendorName || "1688 Supplier",
                vendorId: item.productId || "" 
            }));

            const orderData = {
                orderItems: formattedItems, // ফিক্সড: ডুপ্লিকেট রিমুভ করা হয়েছে
                shippingAddress: {
                    fullName: formData.fullName,
                    phone: formData.phone,
                    city: formData.city,
                    address: formData.address,
                    postCode: formData.postCode
                },
                orderNote: formData.note,
                subTotal: subTotal,
                discount: discount,
                totalPrice: totalPrice,
                paymentMethod: paymentMethod,
                shippingMethod: selectedShipping
            };

            await api.post('/orders', orderData, { 
                headers: { Authorization: `Bearer ${token}` } 
            });

            alert("🎉 Congratulations! Your Order has been Placed!");
            dispatch(clearCart());
            navigate('/dashboard');

        } catch (err) { 
            console.error("Order Error:", err.response?.data || err.message);
            alert("Checkout failed. Check Node terminal for details."); 
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen py-10">
            <div className="container max-w-[1320px] flex flex-col lg:flex-row gap-10 px-4 md:px-0">

                {/* Left Side: Forms */}
                <div className="flex-[2] space-y-6">

                    {/* 1. Contact Info */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                            <span className="bg-primary text-white w-6 h-6 flex items-center justify-center rounded-full text-[10px]">1</span>
                            Contact Information
                        </h3>
                        <input
                            type="text" placeholder="Phone Number *"
                            className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-primary focus:ring-2 focus:ring-orange-50 transition-all text-sm font-medium"
                            onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        />
                    </div>

                    {/* 2. Receiver Information */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                            <span className="bg-primary text-white w-6 h-6 flex items-center justify-center rounded-full text-[10px]">2</span>
                            Receiver Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <input type="text" placeholder="Full Name *" className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-primary transition-all text-sm" onChange={e => setFormData({ ...formData, fullName: e.target.value })} />
                            <input type="text" placeholder="District / Town *" className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-primary transition-all text-sm" onChange={e => setFormData({ ...formData, city: e.target.value })} />
                            <input type="text" placeholder="Area / Street Address *" className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-primary transition-all text-sm" onChange={e => setFormData({ ...formData, address: e.target.value })} />
                            <input type="text" placeholder="Postcode / ZIP *" className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-primary transition-all text-sm" onChange={e => setFormData({ ...formData, postCode: e.target.value })} />
                        </div>
                    </div>

                    {/* 3. Note */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                            <span className="bg-primary text-white w-6 h-6 flex items-center justify-center rounded-full text-[10px]">3</span>
                            Additional Note (Optional)
                        </h3>
                        <textarea
                            placeholder="Special instructions for our delivery team..."
                            className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-primary transition-all text-sm h-32 resize-none"
                            onChange={e => setFormData({ ...formData, note: e.target.value })}
                        />
                    </div>
                </div>

                {/* Right Side: Order Summary */}
                <div className="flex-1 min-w-[350px]">
                    <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 sticky top-24">
                        <h3 className="text-lg font-black text-gray-800 mb-6 uppercase tracking-tight">Your Order</h3>

                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500 font-medium">Subtotal Cost</span>
                                <span className="font-bold text-gray-800">${subTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500 font-medium">Shipment Mode</span>
                                <span className="text-secondary font-black">{selectedShipping}</span>
                            </div>
                        </div>

                        {/* Coupon Code */}
                        <div className="bg-gray-50 p-4 rounded-xl mb-6 border border-dashed border-gray-300">
                            <label className="text-[10px] font-black text-gray-400 uppercase mb-2 block tracking-widest">Coupon Code</label>
                            <div className="flex gap-2">
                                <input
                                    type="text" placeholder="YOUVA10" value={coupon}
                                    className="flex-1 p-2 rounded-lg border border-gray-200 outline-none text-xs"
                                    onChange={e => setCoupon(e.target.value)}
                                />
                                <button onClick={applyCoupon} className="bg-gray-800 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-black transition-all">APPLY</button>
                            </div>
                        </div>

                        {discount > 0 && (
                            <div className="flex justify-between text-sm text-green-600 font-bold mb-4 bg-green-50 p-3 rounded-lg border border-green-100">
                                <span>Promo Discount</span>
                                <span>-${discount.toFixed(2)}</span>
                            </div>
                        )}

                        <hr className="border-gray-100 mb-6" />

                        <div className="flex justify-between items-center mb-8">
                            <span className="text-gray-800 font-black">Grand Total</span>
                            <span className="text-3xl font-black text-primary leading-none">${totalPrice.toFixed(2)}</span>
                        </div>

                        {/* Payment Selection */}
                        <div className="space-y-3 mb-8">
                            <label className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-primary bg-orange-50/50' : 'border-gray-100'}`}>
                                <input type="radio" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="accent-primary" />
                                <div className="flex-1 font-bold text-sm text-gray-700">Online Card Payment 💳</div>
                            </label>
                            <label className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-primary bg-orange-50/50' : 'border-gray-100'}`}>
                                <input type="radio" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="accent-primary" />
                                <div className="flex-1 font-bold text-sm text-gray-700">Cash on Delivery 🚚</div>
                            </label>
                        </div>

                        <div className="flex gap-3 mb-6">
                            <input type="checkbox" className="mt-1" checked={agreed} onChange={() => setAgreed(!agreed)} />
                            <p className="text-[11px] text-gray-400 leading-tight">
                                I have read and agree to the <span className="text-primary underline cursor-pointer">Terms & Conditions</span>.
                            </p>
                        </div>

                        <button onClick={handlePlaceOrder} className="w-full bg-primary text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-orange-200 hover:bg-orange-600 transition-all active:scale-95 uppercase">
                            Place Order Now
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Checkout;