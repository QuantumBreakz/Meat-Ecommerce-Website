import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import './MyOrdersPage.css';

const API_BASE = 'http://localhost:3000';
const STATUS_COLORS = { CONFIRMED: '#4a9eff', IN_PREPARATION: '#ff9f1a', READY_FOR_PICKUP: '#b6ff5d', OUT_FOR_DELIVERY: '#ff6b6b', DELIVERED: '#5dff8f', CANCELLED: '#ff4444', ISSUE_FLAGGED: '#ff4444' };

const MyOrdersPage = () => {
    const { token } = useAuth();
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!token) { navigate('/login'); return; }
        fetch(`${API_BASE}/orders/mine`, { headers: { Authorization: `Bearer ${token}` } })
            .then(r => r.json())
            .then(data => { setOrders(Array.isArray(data) ? data : []); setLoading(false); })
            .catch(() => setLoading(false));
    }, [token, navigate]);

    if (loading) return <section className="orders-page"><div className="container"><p className="loading-spinner">Loading...</p></div></section>;

    return (
        <section className="orders-page">
            <div className="container">
                <h1>My Orders</h1>
                {orders.length === 0 ? (
                    <div className="empty-state"><p>You haven't placed any orders yet.</p><Link to="/products" className="lime-btn">Browse Products</Link></div>
                ) : (
                    <div className="orders-list">
                        {orders.map(order => (
                            <Link to={`/orders/${order.id}`} key={order.id} className="order-card">
                                <div className="order-header">
                                    <strong>#{order.orderNumber}</strong>
                                    <span className="status-badge" style={{ background: STATUS_COLORS[order.status] || '#555' }}>{order.status.replace(/_/g, ' ')}</span>
                                </div>
                                <div className="order-meta">
                                    <span>{new Date(order.createdAt).toLocaleDateString('en-GB')}</span>
                                    <span className="order-total">£{Number(order.totalAmount).toFixed(2)}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default MyOrdersPage;
