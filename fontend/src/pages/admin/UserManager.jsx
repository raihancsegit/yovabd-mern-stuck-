import React, { useEffect, useState } from 'react';
import api from '../../api/config';
import AdminLayout from '../../components/admin/AdminLayout';

const UserManager = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const token = localStorage.getItem('token');

    const fetchUsers = async () => {
        try {
            const res = await api.get('/admin/users', { headers: { Authorization: `Bearer ${token}` } });
            setUsers(res.data);
        } catch (err) { console.log(err); }
        finally { setLoading(false); }
    };

    useEffect(() => { fetchUsers(); }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to remove this user?")) {
            try {
                await api.delete(`/admin/users/${id}`, { headers: { Authorization: `Bearer ${token}` } });
                alert("User Removed!");
                fetchUsers();
            } catch (err) { alert("Failed to delete"); }
        }
    };

    if (loading) return <AdminLayout><div className="spinner"></div></AdminLayout>;

    return (
        <AdminLayout>
            <div className="mb-10">
                <h2 className="text-3xl font-black text-white tracking-tight">👥 User <span className="text-primary">Management</span></h2>
                <p className="text-zinc-500 text-sm mt-1">Manage your customer database and roles.</p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-[32px] overflow-hidden shadow-2xl">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-zinc-950 border-b border-zinc-800 text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">
                            <th className="p-6">User Details</th>
                            <th className="p-6">Contact</th>
                            <th className="p-6">Role</th>
                            <th className="p-6">Joined Date</th>
                            <th className="p-6 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-zinc-300">
                        {users.map(u => (
                            <tr key={u._id} className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors">
                                <td className="p-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-primary/20 text-primary rounded-full flex items-center justify-center font-black">
                                            {u.name[0]}
                                        </div>
                                        <div>
                                            <div className="font-bold text-white text-sm">{u.name}</div>
                                            <div className="text-[10px] text-zinc-500 uppercase font-bold">{u._id}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-6">
                                    <div className="text-sm">{u.email}</div>
                                    <div className="text-xs text-zinc-500">{u.phone}</div>
                                </td>
                                <td className="p-6">
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${u.role === 'admin' ? 'bg-primary/20 text-primary' : 'bg-zinc-800 text-zinc-400'}`}>
                                        {u.role}
                                    </span>
                                </td>
                                <td className="p-6 text-sm text-zinc-500">
                                    {new Date(u.createdAt).toLocaleDateString()}
                                </td>
                                <td className="p-6 text-right">
                                    <button 
                                        onClick={() => handleDelete(u._id)}
                                        className="text-red-500 hover:text-red-400 transition-colors text-lg"
                                    >
                                        🗑️
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
};

export default UserManager;