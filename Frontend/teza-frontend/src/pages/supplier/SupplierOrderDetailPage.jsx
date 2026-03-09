import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import OrderInvoice from '../../components/OrderInvoice';
import './SupplierPages.css';

const API_BASE = 'http://localhost:3000';

const SupplierOrderDetailPage = () => {
    const { id } = useParams();
    const { token } = useAuth();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchOrder = () => {
        fetch(`${API_BASE}/orders/${id}`, { headers: { Authorization: `Bearer ${token}` } })
            .then(r => r.json()).then(data => { setOrder(data); setLoading(false); }).catch(() => setLoading(false));
    };

    useEffect(() => { if (token) fetchOrder(); }, [id, token]);

    const updateStatus = async (status) => {
        await fetch(`${API_BASE}/orders/${id}/status`, {
            method: 'PATCH', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ status })
        });
        fetchOrder();
    };

    const flagIssue = async () => {
        await fetch(`${API_BASE}/orders/${id}/issue`, {
            method: 'PATCH', headers: { Authorization: `Bearer ${token}` }
        });
        fetchOrder();
    };

    if (loading) return <div className="supplier-layout"><main className="supplier-main"><p className="loading-spinner">Loading...</p></main></div>;
    if (!order) return <div className="supplier-layout"><main className="supplier-main"><p>Order not found.</p></main></div>;

    return (
        <div className="supplier-layout">
            <aside className="supplier-sidebar">
                <div className="sidebar-logo">TEZA<span>Supplier</span></div>
                <nav><button className="nav-item" onClick={() => navigate('/supplier/orders')}>← Back to Orders</button></nav>
            </aside>
            <main className="supplier-main">
                <h1>Order #{order.orderNumber}</h1>
                <p className="order-date">Placed: {new Date(order.createdAt).toLocaleString('en-GB')}</p>
                <p>Status: <strong>{order.status.replace(/_/g, ' ')}</strong> {order.complexityFlag && <span className="complexity-flag">⚠ HIGH COMPLEXITY</span>}</p>

                <div className="action-buttons">
                    {order.status === 'CONFIRMED' && <button className="lime-btn" onClick={() => updateStatus('IN_PREPARATION')}>Start Preparing</button>}
                    {order.status === 'IN_PREPARATION' && <button className="lime-btn" onClick={() => updateStatus('READY_FOR_PICKUP')}>Mark Ready for Pickup</button>}
                    <button className="lime-btn" onClick={() => window.print()} style={{ background: '#fff', color: '#000' }}>Print Invoice</button>
                    <button className="outline-btn danger-btn" onClick={flagIssue}>Flag Issue</button>
                </div>

                <h2 className="section-title">Order Items</h2>
                <table className="supplier-table">
                    <thead><tr><th>Product</th><th>Qty</th><th>Weight</th><th>Cut</th><th>Fat</th><th>Bone</th><th>Packing</th><th>Notes</th></tr></thead>
                    <tbody>
                        {order.items?.map(item => (
                            <tr key={item.id}>
                                <td><strong>{item.product?.name || '—'}</strong></td>
                                <td>{item.quantity}</td>
                                <td>{item.weight || '—'}</td>
                                <td>{item.cutType || '—'}</td>
                                <td>{item.fatPreference || '—'}</td>
                                <td>{item.bonePreference || '—'}</td>
                                <td>{item.packingStyle || '—'}</td>
                                <td>{item.specialNotes || '—'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="order-summary-block">
                    <div><span>Subtotal</span><span>£{Number(order.subtotal).toFixed(2)}</span></div>
                    <div><span>Delivery Fee</span><span>£{Number(order.deliveryFee).toFixed(2)}</span></div>
                    <div className="total"><span>Total</span><span>£{Number(order.totalAmount).toFixed(2)}</span></div>
                </div>
            </main>
            <OrderInvoice order={order} />
        </div>
    );
};

export default SupplierOrderDetailPage;
