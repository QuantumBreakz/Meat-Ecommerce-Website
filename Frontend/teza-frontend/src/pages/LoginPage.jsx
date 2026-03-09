import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import './AuthPages.css';

const LoginPage = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true); setError('');
        const result = await login(email, password);
        if (result.success) { navigate('/'); }
        else { setError(result.message); }
        setLoading(false);
    };

    return (
        <section className="auth-page">
            <div className="auth-card">
                <div className="auth-logo">TEZA</div>
                <h1>Welcome Back</h1>
                <p className="auth-sub">Sign in to your account</p>
                {error && <div className="auth-error">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <input type="email" placeholder="Email Address" value={email} onChange={e => setEmail(e.target.value)} required />
                    <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
                    <button type="submit" className="lime-btn auth-submit" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
                </form>
                <p className="auth-switch">Don't have an account? <Link to="/register">Create one</Link></p>
            </div>
        </section>
    );
};

export default LoginPage;
