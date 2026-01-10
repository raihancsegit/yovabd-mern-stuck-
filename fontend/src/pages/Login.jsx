import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/config';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            const res = await api.post('/auth/login', formData);

            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));

            if (res.data.user.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/');
            }

            window.location.reload();
        } catch (err) {
            setError(err.response?.data?.error || "Login failed. Please check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-gray-50">
            <div className="max-w-md w-full bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-black text-gray-800 tracking-tighter">Welcome Back!</h2>
                    <p className="text-gray-400 text-sm mt-2 font-medium">Login to manage your YouvaBD account</p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm mb-6 border border-red-100 font-bold">
                        ⚠️ {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-5">
                    <div>
                        <label className="text-xs font-black text-gray-400 uppercase ml-1">Email Address</label>
                        <input
                            type="email"
                            placeholder="example@mail.com"
                            required
                            className="w-full p-4 mt-1 rounded-2xl border border-gray-200 outline-none focus:border-primary focus:ring-4 focus:ring-orange-50 transition-all font-medium"
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="text-xs font-black text-gray-400 uppercase ml-1">Password</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            required
                            className="w-full p-4 mt-1 rounded-2xl border border-gray-200 outline-none focus:border-primary focus:ring-4 focus:ring-orange-50 transition-all font-medium"
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary text-white py-4 rounded-2xl font-black text-lg shadow-lg shadow-orange-200 hover:bg-orange-600 transition-all active:scale-95 uppercase tracking-tighter mt-4"
                    >
                        {loading ? "Authenticating..." : "Login Now"}
                    </button>
                </form>

                <div className="mt-8 text-center text-sm">
                    <span className="text-gray-500 font-medium">Don't have an account? </span>
                    <Link to="/register" className="text-primary font-black hover:underline no-underline uppercase tracking-tight">
                        Register Free
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Login;