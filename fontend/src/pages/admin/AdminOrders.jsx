import React, { useEffect, useState } from 'react';
import api from '../../api/config';
import AdminLayout from '../../components/admin/AdminLayout';
import { Link } from 'react-router-dom';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const token = localStorage.getItem('token');

    const fetchOrders = async () => {
        try {
            const res = await api.get('/admin/orders', { headers: { Authorization: `Bearer ${token}` } });
            setOrders(res.data);
        } catch (err) { console.log(err); }
        finally { setLoading(false); }
    };

    useEffect(() => { fetchOrders(); }, []);

    const handleStatusUpdate = async (id, newStatus) => {
        try {
            await api.put(`/admin/orders/${id}`, { status: newStatus }, { headers: { Authorization: `Bearer ${token}` } });
            alert(`Order status changed to ${newStatus}`);
            fetchOrders(); // লিস্ট রিফ্রেশ
        } catch (err) { alert("Failed to update status"); }
    };

    return (
        <AdminLayout>
            <div className="mb-10">
                <h2 className="text-3xl font-black text-white tracking-tight">📦 Order <span className="text-primary">Management</span></h2>
                <p className="text-zinc-500 text-sm mt-1">Review and process customer orders from China 1688.</p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-[32px] overflow-hidden shadow-2xl">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-zinc-950 border-b border-zinc-800 text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">
                            <th className="p-6">Order ID / Date</th>
                            <th className="p-6">Customer</th>
                            <th className="p-6">Total Price</th>
                            <th className="p-6">Status</th>
                            <th className="p-6 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-zinc-300">
                        {orders.map(order => (
                            <tr key={order._id} className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors group">
                                <td className="p-6">
                                    <div className="font-bold text-white text-sm">#{order._id.substring(18).toUpperCase()}</div>
                                    <div className="text-[10px] text-zinc-500 mt-1">{new Date(order.createdAt).toLocaleString()}</div>
                                </td>
                                <td className="p-6">
                                    <div className="text-sm font-bold text-zinc-200">{order.shippingAddress.fullName}</div>
                                    <div className="text-xs text-zinc-500">{order.shippingAddress.phone}</div>
                                </td>
                                <td className="p-6">
                                    <div className="text-lg font-black text-primary">${order.totalPrice.toFixed(2)}</div>
                                    <div className="text-[10px] text-zinc-500 uppercase">{order.paymentMethod}</div>
                                </td>
                                <td className="p-6">
                                    <select
                                        value={order.status}
                                        onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                                        className={`p-2 rounded-lg text-[10px] font-black uppercase tracking-widest outline-none border-none cursor-pointer ${order.status === 'Pending' ? 'bg-amber-500/10 text-amber-500' : 'bg-green-500/10 text-green-500'
                                            }`}
                                    >
                                        <option value="Pending">🕒 Pending/Hold</option>
                                        <option value="Processing">⚙️ Processing</option>
                                        <option value="Purchased">🛍️ Purchased</option>
                                        <option value="Shipped">✈️ Shipped</option>
                                        <option value="Delivered">✅ Completed</option>
                                    </select>
                                </td>
                                <td className="p-6 text-right">
                                    <button className="bg-zinc-800 hover:bg-primary text-white text-[10px] font-black px-4 py-2 rounded-xl transition-all uppercase tracking-widest">
                                        <Link to={'/admin/orders/' + order._id}>Details</Link>

                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {orders.length === 0 && (
                    <div className="p-20 text-center text-zinc-600 font-bold uppercase tracking-widest">No orders found.</div>
                )}
            </div>
        </AdminLayout>
    );
};

export default AdminOrders;