import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import OrderInvoice from '../../components/OrderInvoice';

const API_BASE = 'http://localhost:3000';

const AdminOrderDetailPage = () => {
    const { id } = useParams();
    const { token } = useAuth();
    const [order, setOrder] = useState(null);

    const fetchOrder = () => {
        if (!token || !id) return;
        fetch(`${API_BASE}/orders/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(r => r.json())
            .then(d => setOrder(d))
            .catch(() => { });
    };

    useEffect(() => {
        fetchOrder();
    }, [id, token]);

    const handleStatusUpdate = async (status) => {
        await fetch(`${API_BASE}/orders/${id}/status`, {
            method: 'PATCH',
            headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ status })
        });
        setOrder(prev => ({ ...prev, status }));
    };

    const handleFlagIssue = async () => {
        if (!window.confirm('Are you sure you want to flag this order as having an issue?')) return;
        await fetch(`${API_BASE}/orders/${id}/issue`, {
            method: 'PATCH',
            headers: { Authorization: `Bearer ${token}` }
        });
        fetchOrder();
    };

    if (!order) return <div className="admin-page-container">Loading...</div>;

    return (
        <>
            <div className="admin-page-header">
                <div>
                    <Link to="/admin/orders" style={{ color: '#888', textDecoration: 'none', fontSize: 13 }}>&larr; Back to Orders</Link>
                    <h1 className="admin-page-title" style={{ marginTop: 8 }}>Order #{order.id.split('-')[0].toUpperCase()}</h1>
                </div>
                <div>
                    <span className="status-badge" style={{ background: order.status === 'ISSUE' ? 'rgba(235, 87, 87, 0.15)' : 'rgba(255, 255, 255, 0.1)', color: order.status === 'ISSUE' ? '#eb5757' : '#fff', fontSize: 14 }}>{order.status}</span>
                </div>
            </div>

            <div className="admin-card" style={{ marginBottom: 32 }}>
                <h3 style={{ marginBottom: 16 }}>Order Details</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, fontSize: 14, color: '#ccc' }}>
                    <div>
                        <p><strong>Customer:</strong> {order.customer?.email || 'Guest'}</p>
                        <p><strong>Date Placed:</strong> {new Date(order.createdAt).toLocaleString()}</p>
                        <p><strong>Total Amount:</strong> £{Number(order.totalAmount).toFixed(2)}</p>
                    </div>
                    <div>
                        <p><strong>Delivery Address:</strong> {order.address || 'N/A'}</p>
                        <p><strong>Notes:</strong> {order.notes || 'None'}</p>
                    </div>
                </div>
            </div>

            <div className="admin-card" style={{ marginBottom: 32 }}>
                <h3 style={{ marginBottom: 16 }}>Items</h3>
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Quantity</th>
                            <th>Price</th>
                            <th>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        {order.items?.map(it => (
                            <tr key={it.id}>
                                <td><strong style={{ color: '#fff' }}>{it.product?.name || 'Unknown'}</strong></td>
                                <td>x{it.quantity}</td>
                                <td>£{Number(it.priceAtTime).toFixed(2)}</td>
                                <td>£{(Number(it.priceAtTime) * it.quantity).toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="admin-card">
                <h3 style={{ marginBottom: 16 }}>Update Status</h3>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                    <button className="lime-btn admin-submit-btn" onClick={() => handleStatusUpdate('PROCESSING')}>Mark Processing</button>
                    <button className="lime-btn admin-submit-btn" onClick={() => handleStatusUpdate('DISPATCHED')} style={{ background: '#3b82f6', color: '#fff' }}>Mark Dispatched</button>
                    <button className="lime-btn admin-submit-btn" onClick={() => handleStatusUpdate('DELIVERED')} style={{ background: '#10b981', color: '#fff' }}>Mark Delivered</button>
                    <button className="lime-btn admin-submit-btn" onClick={() => window.print()} style={{ background: '#fff', color: '#000' }}>Print Invoice</button>
                    <button className="lime-btn admin-submit-btn" onClick={handleFlagIssue} style={{ background: '#f59e0b', color: '#fff' }}>Flag Issue</button>
                    <button className="lime-btn admin-submit-btn" onClick={() => handleStatusUpdate('CANCELLED')} style={{ background: '#ef4444', color: '#fff' }}>Cancel Order</button>
                </div>
            </div>

            <OrderInvoice order={order} />
        </>
    );
};

export default AdminOrderDetailPage;
