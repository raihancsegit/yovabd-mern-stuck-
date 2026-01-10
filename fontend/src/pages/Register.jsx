import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/config';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '' });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            await api.post('/auth/register', formData);
            alert("🎉 Registration Successful! Please login to continue.");
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.error || "Registration failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[90vh] flex items-center justify-center px-4 py-12 bg-gray-50">
            <div className="max-w-lg w-full bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-black text-gray-800 tracking-tighter">Join YouvaBD</h2>
                    <p className="text-gray-400 text-sm mt-2 font-medium">Start importing high-quality products from China</p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm mb-6 border border-red-100 font-bold text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleRegister} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="space-y-1">
                            <label className="text-xs font-black text-gray-400 uppercase ml-1">Full Name</label>
                            <input
                                type="text" placeholder="John Doe" required
                                className="w-full p-4 rounded-2xl border border-gray-200 outline-none focus:border-primary focus:ring-4 focus:ring-orange-50 transition-all text-sm font-medium"
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-black text-gray-400 uppercase ml-1">Phone Number</label>
                            <input
                                type="text" placeholder="01XXXXXXXXX" required
                                className="w-full p-4 rounded-2xl border border-gray-200 outline-none focus:border-primary focus:ring-4 focus:ring-orange-50 transition-all text-sm font-medium"
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-black text-gray-400 uppercase ml-1">Email Address</label>
                        <input
                            type="email" placeholder="example@mail.com" required
                            className="w-full p-4 rounded-2xl border border-gray-200 outline-none focus:border-primary focus:ring-4 focus:ring-orange-50 transition-all text-sm font-medium"
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-black text-gray-400 uppercase ml-1">Password</label>
                        <input
                            type="password" placeholder="Create a strong password" required
                            className="w-full p-4 rounded-2xl border border-gray-200 outline-none focus:border-primary focus:ring-4 focus:ring-orange-50 transition-all text-sm font-medium"
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary text-white py-4 rounded-2xl font-black text-lg shadow-lg shadow-orange-200 hover:bg-orange-600 transition-all active:scale-95 uppercase tracking-tighter mt-4"
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>
                </form>

                <div className="mt-8 text-center text-sm">
                    <span className="text-gray-500 font-medium">Already have an account? </span>
                    <Link to="/login" className="text-primary font-black hover:underline no-underline uppercase tracking-tight">
                        Login Here
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Register;