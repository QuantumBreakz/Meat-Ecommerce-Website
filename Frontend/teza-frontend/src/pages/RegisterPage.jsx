import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import './AuthPages.css';

const RegisterPage = () => {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: '', passwordHash: '', role: 'CUSTOMER' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true); setError('');
        const result = await register(form);
        if (result.success) { navigate('/'); }
        else { setError(result.message); }
        setLoading(false);
    };

    return (
        <section className="auth-page">
            <div className="auth-card">
                <div className="auth-logo">TEZA</div>
                <h1>Create Account</h1>
                <p className="auth-sub">Sign up for fresh halal meat delivery</p>
                {error && <div className="auth-error">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <input type="email" placeholder="Email Address" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                    <input type="password" placeholder="Password" value={form.passwordHash} onChange={e => setForm({ ...form, passwordHash: e.target.value })} required />
                    <button type="submit" className="lime-btn auth-submit" disabled={loading}>{loading ? 'Creating...' : 'Create Account'}</button>
                </form>
                <p className="auth-switch">Already have an account? <Link to="/login">Sign In</Link></p>
            </div>
        </section>
    );
};

export default RegisterPage;
