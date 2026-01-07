import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/config';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/auth/login', formData);

            // টোকেন এবং ইউজার ইনফো সেভ করা
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));

            // 🔥 রোল অনুযায়ী রিডাইরেক্ট করা
            if (res.data.user.role === 'admin') {
                navigate('/admin'); // অ্যাডমিন হলে ড্যাশবোর্ডে পাঠাবে
            } else {
                navigate('/'); // সাধারণ কাস্টমার হলে হোমে পাঠাবে
            }

            window.location.reload();
        } catch (err) {
            setError(err.response?.data?.error || "Login failed.");
        }
    };

    return (
        <div className="container" style={{ maxWidth: '400px', marginTop: '80px', backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
            <h2 style={{ textAlign: 'center', color: '#ff6a00' }}>Login to YouvaBD</h2>
            {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
                <input type="email" placeholder="Email" required onChange={(e) => setFormData({ ...formData, email: e.target.value })} style={inp} />
                <input type="password" placeholder="Password" required onChange={(e) => setFormData({ ...formData, password: e.target.value })} style={inp} />
                <button type="submit" style={btn}>LOGIN</button>
            </form>
            <p style={{ textAlign: 'center', marginTop: '20px' }}>New here? <Link to="/register">Register</Link></p>
        </div>
    );
};
const inp = { padding: '12px', borderRadius: '5px', border: '1px solid #ddd' };
const btn = { padding: '12px', background: '#ff6a00', color: '#fff', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' };

export default Login;