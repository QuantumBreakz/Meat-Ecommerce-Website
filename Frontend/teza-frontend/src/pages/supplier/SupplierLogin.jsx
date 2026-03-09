import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './SupplierPages.css';

const SupplierLogin = () => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [error, setError] = useState(null);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Note: Actual implementation would likely verify the user role is supplier
            await login(credentials.username, credentials.password);
            navigate('/supplier/orders');
        } catch (err) {
            setError(err.message || 'Login failed. Please check your credentials.');
        }
    };

    return (
        <div className="supplier-auth-page">
            <div className="auth-card">
                <div className="auth-logo supplier-brand">TEZA PARTNERS</div>
                <h1>Supplier Portal</h1>
                <p className="auth-sub">Enter your credentials to manage fulfillments.</p>

                {error && <div className="auth-error">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="username"
                        placeholder="Supplier Username"
                        value={credentials.username}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={credentials.password}
                        onChange={handleChange}
                        required
                    />
                    <button type="submit" className="lime-btn auth-submit">ACCESS PORTAL</button>
                </form>
            </div>
        </div>
    );
};

export default SupplierLogin;
