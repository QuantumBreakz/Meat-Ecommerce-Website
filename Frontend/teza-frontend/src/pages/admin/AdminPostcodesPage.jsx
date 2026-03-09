import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';

const API_BASE = 'http://localhost:3000';

const AdminPostcodesPage = () => {
    const { token } = useAuth();
    const [postcodes, setPostcodes] = useState([]);
    const [form, setForm] = useState({ code: '', deliveryCharge: '', minimumOrder: '' });

    const fetchPostcodes = () => {
        fetch(`${API_BASE}/postcodes`)
            .then(r => r.json())
            .then(d => setPostcodes(Array.isArray(d) ? d : []))
            .catch(() => { });
    };

    useEffect(() => { fetchPostcodes(); }, []);

    const handleAdd = async (e) => {
        e.preventDefault();
        await fetch(`${API_BASE}/postcodes`, {
            method: 'POST',
            headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({
                code: form.code.toUpperCase(),
                deliveryCharge: Number(form.deliveryCharge),
                minimumOrder: Number(form.minimumOrder)
            })
        });
        setForm({ code: '', deliveryCharge: '', minimumOrder: '' });
        fetchPostcodes();
    };

    const handleDelete = async (id) => {
        if (!confirm('Remove this postcode from serviceable areas?')) return;
        await fetch(`${API_BASE}/postcodes/${id}`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` }
        });
        fetchPostcodes();
    };

    return (
        <>
            <div className="admin-page-header">
                <div>
                    <h1 className="admin-page-title">Serviceable Postcodes</h1>
                    <p style={{ color: '#888', marginTop: 8 }}>{postcodes.length} areas currently authorized for delivery.</p>
                </div>
            </div>

            <div className="admin-card" style={{ marginBottom: 32 }}>
                <h3 style={{ marginBottom: 16, fontSize: 16 }}>Add Serviceable Area</h3>
                <form onSubmit={handleAdd} className="admin-inline-form">
                    <input className="admin-input" placeholder="e.g. E1" value={form.code} onChange={e => setForm({ ...form, code: e.target.value })} required />
                    <input className="admin-input" placeholder="Delivery Charge (£)" type="number" step="0.01" value={form.deliveryCharge} onChange={e => setForm({ ...form, deliveryCharge: e.target.value })} required />
                    <input className="admin-input" placeholder="Minimum Order (£)" type="number" step="0.01" value={form.minimumOrder} onChange={e => setForm({ ...form, minimumOrder: e.target.value })} required />
                    <button type="submit" className="lime-btn admin-submit-btn">Authorize Postcode</button>
                </form>
            </div>

            <div className="admin-card">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Postcode Prefix</th>
                            <th>Delivery Charge</th>
                            <th>Minimum Order</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {postcodes.map(pc => (
                            <tr key={pc.id}>
                                <td><strong style={{ color: '#fff', fontSize: 16 }}>{pc.code}</strong></td>
                                <td>£{Number(pc.deliveryCharge).toFixed(2)}</td>
                                <td>£{Number(pc.minimumOrder).toFixed(2)}</td>
                                <td><span className="status-badge" style={{ background: 'rgba(76, 175, 80, 0.15)', color: '#4CAF50' }}>Active</span></td>
                                <td><button className="text-btn" onClick={() => handleDelete(pc.id)} style={{ color: '#eb5757' }}>Revoke</button></td>
                            </tr>
                        ))}
                        {postcodes.length === 0 && (
                            <tr><td colSpan="5">No postcodes configured. Deliveries are disabled.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default AdminPostcodesPage;
