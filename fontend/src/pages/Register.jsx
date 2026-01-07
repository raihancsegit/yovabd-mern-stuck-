import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/config';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '' });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await api.post('/auth/register', formData);
            alert("Registration Successful! Please Login.");
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.error || "Registration failed.");
        }
    };

    return (
        <div className="container" style={{ maxWidth: '450px', marginTop: '50px', backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
            <h2 style={{ textAlign: 'center', color: '#ff6a00' }}>Create YouvaBD Account</h2>
            {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
            <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
                <input type="text" placeholder="Full Name" required onChange={(e) => setFormData({ ...formData, name: e.target.value })} style={inputStyle} />
                <input type="email" placeholder="Email Address" required onChange={(e) => setFormData({ ...formData, email: e.target.value })} style={inputStyle} />
                <input
                    type="text"
                    placeholder="Phone Number (01XXXXXXXXX)"
                    required
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    style={inputStyle}
                />
                <input type="text" placeholder="Phone Number" required onChange={(e) => setFormData({ ...formData, phone: e.target.value })} style={inputStyle} />
                <input type="password" placeholder="Password" required onChange={(e) => setFormData({ ...formData, password: e.target.value })} style={inputStyle} />
                <button type="submit" style={buttonStyle}>REGISTER</button>
            </form>
            <p style={{ textAlign: 'center', marginTop: '20px' }}>Already have an account? <Link to="/login" style={{ color: '#ff6a00' }}>Login Here</Link></p>
        </div>
    );
};

const inputStyle = { padding: '12px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '15px' };
const buttonStyle = { padding: '12px', background: '#ff6a00', color: '#fff', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' };

export default Register;