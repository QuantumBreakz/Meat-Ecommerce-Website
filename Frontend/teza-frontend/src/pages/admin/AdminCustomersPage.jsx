import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';

const API_BASE = 'http://localhost:3000';

const AdminCustomersPage = () => {
    const { token } = useAuth();
    const [customers, setCustomers] = useState([]);
    const [viewingCustomer, setViewingCustomer] = useState(null);

    const fetchCustomers = () => {
        if (!token) return;
        fetch(`${API_BASE}/customers`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(r => r.json())
            .then(d => setCustomers(Array.isArray(d) ? d : []))
            .catch(() => { });
    };

    useEffect(() => {
        fetchCustomers();
    }, [token]);

    const handleViewProfile = async (id) => {
        try {
            const res = await fetch(`${API_BASE}/customers/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            const data = await res.json();
            if (res.ok) {
                setViewingCustomer(data);
            }
        } catch (e) { }
    };

    return (
        <>
            <div className="admin-page-header">
                <div>
                    <h1 className="admin-page-title">Registered Customers</h1>
                    <p style={{ color: '#888', marginTop: 8 }}>{customers.length} total customers registered.</p>
                </div>
            </div>

            <div className="admin-card">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Customer Contact</th>
                            <th>Total Orders</th>
                            <th>Registration Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {customers.map(c => (
                            <tr key={c.id}>
                                <td>
                                    <strong style={{ color: '#fff' }}>{c.phone || c.email}</strong><br />
                                    <span style={{ fontSize: 11, color: '#666' }}>ID: {c.id.split('-')[0]}</span>
                                </td>
                                <td><span className="status-badge" style={{ background: 'rgba(255, 255, 255, 0.1)', color: '#fff' }}>{c.orders?.length || 0}</span></td>
                                <td>{new Date(c.createdAt).toLocaleDateString()}</td>
                                <td><button className="text-btn" onClick={() => handleViewProfile(c.id)} style={{ color: 'var(--accent-lime)' }}>View Profile</button></td>
                            </tr>
                        ))}
                        {customers.length === 0 && (
                            <tr><td colSpan="4">No customers found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* View Profile Modal */}
            {viewingCustomer && (
                <div className="admin-modal-overlay" onClick={() => setViewingCustomer(null)}>
                    <div className="admin-modal-content admin-card" style={{ maxWidth: 640 }} onClick={e => e.stopPropagation()}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                            <h3 style={{ margin: 0 }}>Customer Profile</h3>
                            <button className="text-btn" onClick={() => setViewingCustomer(null)} style={{ fontSize: 16 }}>&times; Close</button>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, fontSize: 14, color: '#ccc', marginBottom: 24 }}>
                            <div>
                                <p style={{ marginBottom: 8 }}><strong style={{ color: '#fff' }}>Email:</strong> {viewingCustomer.email}</p>
                                <p style={{ marginBottom: 8 }}><strong style={{ color: '#fff' }}>Phone:</strong> {viewingCustomer.phone || 'N/A'}</p>
                                <p style={{ marginBottom: 8 }}><strong style={{ color: '#fff' }}>Joined:</strong> {new Date(viewingCustomer.createdAt).toLocaleDateString()}</p>
                            </div>
                            <div>
                                <h4 style={{ color: '#fff', marginBottom: 8, fontSize: 13 }}>Saved Addresses</h4>
                                {viewingCustomer.addresses?.length > 0 ? (
                                    <ul style={{ paddingLeft: 16, margin: 0, color: '#aaa', fontSize: 13 }}>
                                        {viewingCustomer.addresses.map(a => (
                                            <li key={a.id} style={{ marginBottom: 4 }}>{a.street}, {a.city}, {a.postcode}</li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p style={{ margin: 0, fontSize: 13, color: '#888' }}>No addresses saved.</p>
                                )}
                            </div>
                        </div>

                        <h4 style={{ color: '#fff', marginBottom: 12, fontSize: 14 }}>Order History</h4>
                        {viewingCustomer.orders?.length > 0 ? (
                            <div style={{ maxHeight: 200, overflowY: 'auto', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 6 }}>
                                <table className="admin-table" style={{ margin: 0 }}>
                                    <thead>
                                        <tr>
                                            <th>Order ID</th>
                                            <th>Date</th>
                                            <th>Status</th>
                                            <th>Total</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {viewingCustomer.orders.map(o => (
                                            <tr key={o.id}>
                                                <td>{o.id.split('-')[0].toUpperCase()}</td>
                                                <td>{new Date(o.createdAt).toLocaleDateString()}</td>
                                                <td><span className="status-badge" style={{ background: 'rgba(255, 255, 255, 0.1)', fontSize: 10 }}>{o.status}</span></td>
                                                <td>£{Number(o.totalAmount).toFixed(2)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <p style={{ fontSize: 13, color: '#888' }}>This customer hasn't placed any orders yet.</p>
                        )}
                    </div>
                </div>
            )}
        </>
    );
};

export default AdminCustomersPage;
