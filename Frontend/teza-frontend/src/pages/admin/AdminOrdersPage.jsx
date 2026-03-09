import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const API_BASE = 'http://localhost:3000';

const AdminOrdersPage = () => {
    const { token } = useAuth();
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        if (!token) return;
        fetch(`${API_BASE}/orders`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(r => r.json())
            .then(d => setOrders(Array.isArray(d) ? d : []))
            .catch(() => { });
    }, [token]);

    return (
        <>
            <div className="admin-page-header">
                <div>
                    <h1 className="admin-page-title">Orders Directory</h1>
                    <p style={{ color: '#888', marginTop: 8 }}>{orders.length} total orders processed.</p>
                </div>
            </div>

            <div className="admin-card">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Status</th>
                            <th>Total (£)</th>
                            <th>Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map(o => (
                            <tr key={o.id}>
                                <td><strong style={{ color: '#fff' }}>{o.id.split('-')[0].toUpperCase()}</strong></td>
                                <td>{o.customer?.email || 'Guest'}</td>
                                <td><span className="status-badge" style={{ background: 'rgba(182, 255, 93, 0.15)', color: 'var(--accent-lime)' }}>{o.status}</span></td>
                                <td>£{Number(o.totalAmount).toFixed(2)}</td>
                                <td>{new Date(o.createdAt).toLocaleDateString()}</td>
                                <td><Link to={`/admin/orders/${o.id}`} className="text-btn" style={{ textDecoration: 'none' }}>View Details</Link></td>
                            </tr>
                        ))}
                        {orders.length === 0 && (
                            <tr><td colSpan="6">No orders found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default AdminOrdersPage;
