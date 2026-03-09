import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './OrderTrackingPage.css';

const API_BASE = 'http://localhost:3000';
const STATUSES = ['CONFIRMED', 'IN_PREPARATION', 'READY_FOR_PICKUP', 'OUT_FOR_DELIVERY', 'DELIVERED'];

const OrderTrackingPage = () => {
    const { id } = useParams();
    const { token } = useAuth();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const headers = {};
        if (token) headers.Authorization = `Bearer ${token}`;
        fetch(`${API_BASE}/orders/${id}`, { headers })
            .then(r => r.json())
            .then(data => { setOrder(data); setLoading(false); })
            .catch(() => setLoading(false));
    }, [id, token]);

    if (loading) return <section className="tracking-page"><div className="container"><p className="loading-spinner">Loading...</p></div></section>;
    if (!order) return <section className="tracking-page"><div className="container"><p>Order not found.</p></div></section>;

    const currentIdx = STATUSES.indexOf(order.status);

    return (
        <section className="tracking-page">
            <div className="container">
                <h1>Order #{order.orderNumber}</h1>
                <p className="order-date">Placed on {new Date(order.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>

                <div className="status-stepper">
                    {STATUSES.map((status, idx) => (
                        <div key={status} className={`step ${idx <= currentIdx ? 'completed' : ''} ${idx === currentIdx ? 'current' : ''}`}>
                            <div className="step-dot">{idx <= currentIdx ? '✓' : idx + 1}</div>
                            <span className="step-label">{status.replace(/_/g, ' ')}</span>
                        </div>
                    ))}
                </div>

                {order.trackingUrl && (
                    <a href={order.trackingUrl} target="_blank" rel="noreferrer" className="lime-btn tracking-link">
                        Track Live Delivery →
                    </a>
                )}

                <div className="order-details-grid">
                    <div className="detail-block">
                        <h3>Items</h3>
                        {order.items?.map(item => (
                            <div key={item.id} className="tracking-item">
                                <strong>{item.product?.name || 'Product'}</strong>
                                <span>×{item.quantity} — £{Number(item.priceAtTime).toFixed(2)}</span>
                                <p className="item-customs-small">{[item.weight, item.cutType, item.fatPreference].filter(Boolean).join(' · ')}</p>
                            </div>
                        ))}
                    </div>
                    <div className="detail-block">
                        <h3>Summary</h3>
                        <div className="summary-row"><span>Subtotal</span><span>£{Number(order.subtotal).toFixed(2)}</span></div>
                        <div className="summary-row"><span>Delivery</span><span>£{Number(order.deliveryFee).toFixed(2)}</span></div>
                        <div className="summary-row total"><span>Total</span><span>£{Number(order.totalAmount).toFixed(2)}</span></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default OrderTrackingPage;
