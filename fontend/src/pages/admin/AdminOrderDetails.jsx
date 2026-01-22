import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/config';
import AdminLayout from '../../components/admin/AdminLayout';

const AdminOrderDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [shippingInput, setShippingInput] = useState(0);
    const token = localStorage.getItem('token');

    useEffect(() => {
        const fetchOrder = async () => {
            setLoading(true);
            try {
                const res = await api.get(`/admin/orders/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setOrder(res.data);
            } catch (err) {
                setError("Order not found or server error.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchOrder();
    }, [id, token]);

    const handleUpdate = async (updateData) => {
        try {
            await api.put(`/admin/orders/${id}`, updateData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert("✅ Updated Successfully!");
            window.location.reload();
        } catch (err) { alert("❌ Update failed"); }
    };

    if (loading) return <AdminLayout><div className="flex justify-center p-20"><div className="spinner"></div></div></AdminLayout>;
    if (error || !order) return <AdminLayout><div className="text-red-500 p-10 text-center font-bold">{error}</div></AdminLayout>;

    return (
        <AdminLayout>
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <button onClick={() => navigate('/admin/orders')} className="text-zinc-500 hover:text-white text-sm font-bold transition uppercase tracking-widest">← Back to Orders</button>
                <h2 className="text-2xl font-black text-white tracking-tighter uppercase">Order Details</h2>
                <div className="bg-primary/10 text-primary border border-primary/20 px-5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                    {order.status}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Products & Customer */}
                <div className="lg:col-span-2 space-y-6">
                    
                    {/* --- Product List --- */}
                    <div className="bg-zinc-900 border border-zinc-800 rounded-[32px] p-8 shadow-xl">
                        <h4 className="text-zinc-500 text-[10px] font-black uppercase mb-8 tracking-[0.2em]">Ordered Products</h4>
                        <div className="space-y-8">
                            {order.orderItems.map((item, i) => {
                                // ১৬৮৮ লিঙ্ক জেনারেট করা
                                const cleanId = item.skuId?.replace('abb-', '');
                                const productUrl = `https://detail.1688.com/offer/${cleanId}.html`;

                                return (
                                    <div key={i} className="bg-black/40 p-6 rounded-2xl border border-zinc-800/50 group">
                                        <div className="flex flex-col md:flex-row gap-6 items-start">
                                            <img src={item.pic} className="w-24 h-24 rounded-xl object-cover shadow-lg" alt="" />
                                            <div className="flex-1">
                                                <div className="text-base font-bold text-white mb-1 leading-tight">{item.title}</div>
                                                <div className="flex flex-wrap gap-3 mt-3">
                                                    <div className="bg-zinc-800 px-3 py-1 rounded text-[10px] text-zinc-400 font-bold uppercase">Variation: <span className="text-primary">{item.variation || "N/A"}</span></div>
                                                    <div className="bg-zinc-800 px-3 py-1 rounded text-[10px] text-zinc-400 font-bold uppercase">SKU: {item.skuId}</div>
                                                </div>

                                                {/* 🏪 আপনার চাওয়া সেলার এবং ১৬৮৮ লিঙ্ক সেকশন */}
                                                <div className="mt-5 p-4 bg-primary/5 border border-primary/10 rounded-xl flex items-center justify-between">
                                                    <div>
                                                        <div className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">Supplied By</div>
                                                        <div className="text-sm font-bold text-zinc-200">{item.vendorName || "1688 Factory"}</div>
                                                    </div>
                                                    <a 
                                                        href={productUrl} 
                                                        target="_blank" 
                                                        rel="noopener noreferrer"
                                                        className="bg-secondary text-white px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest no-underline hover:bg-opacity-80 transition-all shadow-lg shadow-cyan-900/20"
                                                    >
                                                        Buy from 1688 ↗
                                                    </a>
                                                </div>
                                            </div>
                                            <div className="text-right min-w-[100px]">
                                                <div className="text-xl font-black text-white">${item.price.toFixed(2)}</div>
                                                <div className="text-xs text-zinc-500 font-bold uppercase mt-1">Qty: {item.qty}</div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Customer & Shipping Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-[32px]">
                            <h4 className="text-zinc-500 text-[10px] font-black uppercase mb-4 tracking-widest">Customer Profile</h4>
                            <p className="text-sm font-black text-white">{order.shippingAddress.fullName}</p>
                            <p className="text-xs text-zinc-400 mt-2">📞 {order.shippingAddress.phone}</p>
                            <p className="text-xs text-zinc-400 mt-1">✉️ {order.user?.email}</p>
                        </div>
                        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-[32px]">
                            <h4 className="text-zinc-500 text-[10px] font-black uppercase mb-4 tracking-widest">Delivery Address</h4>
                            <p className="text-xs text-zinc-300 leading-loose font-medium">
                                {order.shippingAddress.address}, {order.shippingAddress.city} <br />
                                <span className="text-primary font-black uppercase">Postcode: {order.shippingAddress.postCode}</span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Column: Controls */}
                <div className="space-y-6">
                    <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-[32px] shadow-2xl">
                        <h4 className="text-zinc-500 text-[10px] font-black uppercase mb-8 tracking-widest text-center">Order Status & Pay</h4>
                        
                        <div className="space-y-4 mb-8 text-sm font-bold">
                            <div className="flex justify-between text-zinc-400"><span>Items Total</span> <span>${order.subTotal?.toFixed(2)}</span></div>
                            <div className="flex justify-between text-red-400"><span>Discount</span> <span>-${order.discount?.toFixed(2)}</span></div>
                            <div className="flex justify-between text-primary text-xl font-black border-t border-zinc-800 pt-4">
                                <span>Grand Total</span> <span>${order.totalPrice.toFixed(2)}</span>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-zinc-600 uppercase ml-1">Update Progress</label>
                                <select 
                                    value={order.status} 
                                    onChange={(e) => handleUpdate({ status: e.target.value })}
                                    className="w-full bg-black border border-zinc-800 p-4 rounded-xl text-xs font-black uppercase outline-none text-white focus:border-primary transition-all"
                                >
                                    <option value="Pending">🕒 Pending</option>
                                    <option value="Processing">⚙️ Processing</option>
                                    <option value="Purchased">🛍️ Purchased</option>
                                    <option value="Shipped">✈️ Shipped</option>
                                    <option value="Arrived at BD">🇧🇩 Arrived BD</option>
                                    <option value="Delivered">✅ Delivered</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-zinc-600 uppercase ml-1">Payment Status</label>
                                <select 
                                    value={order.paymentStatus} 
                                    onChange={(e) => handleUpdate({ paymentStatus: e.target.value })}
                                    className="w-full bg-black border border-zinc-800 p-4 rounded-xl text-xs font-black uppercase outline-none text-white focus:border-primary transition-all"
                                >
                                    <option value="Unpaid">🔴 Unpaid</option>
                                    <option value="Paid">🟢 Paid</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Shipping Charge Adjustment */}
                    <div className="bg-primary/5 border border-primary/20 p-8 rounded-[32px]">
                        <h4 className="text-primary text-[10px] font-black uppercase mb-4 tracking-widest text-center">Update Shipping Fee</h4>
                        <div className="flex gap-2">
                            <input 
                                type="number" 
                                placeholder="Amount in USD" 
                                onChange={(e) => setShippingInput(e.target.value)}
                                className="flex-1 bg-black border border-zinc-800 p-4 rounded-xl text-sm outline-none text-white focus:border-primary" 
                            />
                            <button 
                                onClick={() => handleUpdate({ shippingPrice: shippingInput })}
                                className="bg-primary text-white px-6 rounded-xl font-black text-xs uppercase shadow-lg shadow-orange-900/20 active:scale-95 transition-all"
                            >Add</button>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default AdminOrderDetails;