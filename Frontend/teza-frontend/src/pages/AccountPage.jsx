import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import './AccountPage.css';

const AccountPage = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => { logout(); navigate('/'); };

    if (!user) return <section className="account-page"><div className="container"><p>Please <Link to="/login">sign in</Link> to view your account.</p></div></section>;

    return (
        <section className="account-page">
            <div className="container">
                <h1>My Account</h1>
                <div className="account-grid">
                    <div className="account-card">
                        <h3>Profile</h3>
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>Role:</strong> {user.role}</p>
                    </div>
                    <div className="account-card">
                        <h3>Quick Links</h3>
                        <Link to="/account/orders" className="account-link">My Orders →</Link>
                        <Link to="/products" className="account-link">Browse Products →</Link>
                    </div>
                </div>
                <button className="outline-btn logout-btn" onClick={handleLogout}>Sign Out</button>
            </div>
        </section>
    );
};

export default AccountPage;
