import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import './SupplierPages.css';

const API_BASE = 'http://localhost:3000';

const SupplierOrdersPage = () => {
    const { user, token, logout } = useAuth();
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('ALL');

    useEffect(() => {
        if (!token) { navigate('/login'); return; }
        fetch(`${API_BASE}/orders/supplier`, { headers: { Authorization: `Bearer ${token}` } })
            .then(r => r.json())
            .then(data => { setOrders(Array.isArray(data) ? data : []); setLoading(false); })
            .catch(() => setLoading(false));
    }, [token, navigate]);

    const filtered = filter === 'ALL' ? orders : orders.filter(o => o.status === filter);

    return (
        <div className="supplier-layout">
            <aside className="supplier-sidebar">
                <div className="sidebar-logo">TEZA<span>Supplier</span></div>
                <nav>
                    <Link to="/supplier/orders" className="nav-item active">Orders</Link>
                </nav>
                <button className="outline-btn sidebar-logout" onClick={() => { logout(); navigate('/login'); }}>Sign Out</button>
            </aside>
            <main className="supplier-main">
                <div className="supplier-header">
                    <h1>Incoming Orders</h1>
                    <div className="filter-pills">
                        {['ALL', 'CONFIRMED', 'IN_PREPARATION', 'READY_FOR_PICKUP'].map(s => (
                            <button key={s} className={`pill ${filter === s ? 'active' : ''}`} onClick={() => setFilter(s)}>{s.replace(/_/g, ' ')}</button>
                        ))}
                    </div>
                </div>
                {loading ? <p className="loading-spinner">Loading...</p> : (
                    <div className="supplier-orders-list">
                        {filtered.map(order => (
                            <Link to={`/supplier/orders/${order.id}`} key={order.id} className="supplier-order-card">
                                <div className="soc-left">
                                    <strong>#{order.orderNumber}</strong>
                                    <span className="soc-date">{new Date(order.createdAt).toLocaleString('en-GB')}</span>
                                </div>
                                <div className="soc-right">
                                    <span className="status-badge" style={{ background: order.complexityFlag ? '#ff6b6b' : 'var(--accent-lime)', color: '#000' }}>
                                        {order.complexityFlag ? '⚠ COMPLEX' : order.status.replace(/_/g, ' ')}
                                    </span>
                                    <span className="soc-total">£{Number(order.totalAmount).toFixed(2)}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default SupplierOrdersPage;
