import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './AdminLogin.css';

const AdminLoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const res = await fetch('http://localhost:3000/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });
            const data = await res.json();

            if (res.ok) {
                // Check if user is actually an admin before letting them into /admin
                if (data.user?.role === 'SUPER_ADMIN' || data.user?.role === 'OPS_ADMIN') {
                    login(data.access_token, data.user);
                    navigate('/admin');
                } else {
                    setError('Access Denied. You do not have administration privileges.');
                }
            } else {
                setError(data.message || 'Invalid admin credentials');
            }
        } catch (err) {
            setError('Server error. Please try again.');
        }
    };

    return (
        <div className="admin-login-layout">
            <div className="admin-login-card">
                <div className="admin-login-header">
                    <h2>TEZA</h2>
                    <span className="admin-badge">SYSTEM SECURE LOGIN</span>
                </div>

                {error && <div className="admin-error-msg">{error}</div>}

                <form onSubmit={handleSubmit} className="admin-login-form">
                    <div className="admin-form-group">
                        <label>Administrator Email</label>
                        <input
                            type="email"
                            required
                            placeholder="admin@teza.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="admin-form-group">
                        <label>Master Password</label>
                        <input
                            type="password"
                            required
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="lime-btn admin-login-btn">
                        AUTHENTICATE
                    </button>
                </form>

                <div className="admin-login-footer">
                    <p>Protected System Area. Unauthorized access is strictly prohibited and logged.</p>
                    <a href="/" className="back-to-site">Return to Public Homepage</a>
                </div>
            </div>
        </div>
    );
};

export default AdminLoginPage;
