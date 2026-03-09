import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';

const API_BASE = 'http://localhost:3000';

const AdminSuppliersPage = () => {
    const { token } = useAuth();
    const [suppliers, setSuppliers] = useState([]);
    const [form, setForm] = useState({ name: '', email: '', phone: '' });

    // Edit Modal State
    const [editingSupplier, setEditingSupplier] = useState(null);
    const [editForm, setEditForm] = useState({ status: 'ACTIVE' });

    const fetchSuppliers = () => {
        fetch(`${API_BASE}/suppliers`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(r => r.json())
            .then(d => setSuppliers(Array.isArray(d) ? d : []))
            .catch(() => { });
    };

    useEffect(() => { if (token) fetchSuppliers(); }, [token]);

    const handleCreate = async (e) => {
        e.preventDefault();
        await fetch(`${API_BASE}/suppliers`, {
            method: 'POST',
            headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
            body: JSON.stringify(form)
        });
        setForm({ name: '', email: '', phone: '' });
        fetchSuppliers();
    };

    const startEdit = (supplier) => {
        setEditingSupplier(supplier);
        setEditForm({
            status: supplier.status || 'ACTIVE'
        });
    };

    const handleUpdateStatus = async (e) => {
        e.preventDefault();
        await fetch(`${API_BASE}/suppliers/${editingSupplier.id}/status`, {
            method: 'PATCH',
            headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: editForm.status })
        });
        setEditingSupplier(null);
        fetchSuppliers();
    };

    return (
        <>
            <div className="admin-page-header">
                <div>
                    <h1 className="admin-page-title">Trusted Suppliers</h1>
                    <p style={{ color: '#888', marginTop: 8 }}>{suppliers.length} farm profiles managed.</p>
                </div>
            </div>

            <div className="admin-card" style={{ marginBottom: 32 }}>
                <h3 style={{ marginBottom: 16, fontSize: 16 }}>Register New Supplier</h3>
                <form onSubmit={handleCreate} className="admin-inline-form">
                    <input className="admin-input" placeholder="Supplier / Farm Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                    <input className="admin-input" placeholder="Email Address" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                    <input className="admin-input" placeholder="Contact Phone" type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required />
                    <button type="submit" className="lime-btn admin-submit-btn">Onboard Supplier</button>
                </form>
            </div>

            <div className="admin-card">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Farm Name</th>
                            <th>Contact</th>
                            <th>Status</th>
                            <th>Onboard Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {suppliers.map(s => (
                            <tr key={s.id}>
                                <td>
                                    <strong style={{ color: '#fff', fontSize: 14 }}>{s.name}</strong><br />
                                    <span style={{ fontSize: 11, color: '#666' }}>ID: {s.id.split('-')[0]}</span>
                                </td>
                                <td>
                                    {s.email}<br />
                                    <span style={{ fontSize: 12, color: '#888' }}>{s.phone || 'N/A'}</span>
                                </td>
                                <td><span className="status-badge" style={{ background: s.status === 'SUSPENDED' ? 'rgba(235, 87, 87, 0.15)' : 'rgba(182, 255, 93, 0.15)', color: s.status === 'SUSPENDED' ? '#eb5757' : 'var(--accent-lime)' }}>{s.status || 'ACTIVE'}</span></td>
                                <td>{new Date(s.createdAt).toLocaleDateString()}</td>
                                <td>
                                    <button className="text-btn" onClick={() => startEdit(s)} style={{ color: 'var(--accent-lime)' }}>Manage Status</button>
                                </td>
                            </tr>
                        ))}
                        {suppliers.length === 0 && (
                            <tr><td colSpan="5">No suppliers registered.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Edit Modal */}
            {editingSupplier && (
                <div className="admin-modal-overlay">
                    <div className="admin-modal-content admin-card">
                        <h3 style={{ marginBottom: 8 }}>Manage Supplier: {editingSupplier.name}</h3>
                        <p style={{ color: '#888', fontSize: 13, marginBottom: 20 }}>Update the operational status of this partner.</p>
                        <form onSubmit={handleUpdateStatus} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: 8, fontSize: 12, color: '#888' }}>Partnership Status</label>
                                <select className="admin-input" style={{ width: '100%' }} value={editForm.status} onChange={e => setEditForm({ ...editForm, status: e.target.value })}>
                                    <option>ACTIVE</option>
                                    <option>SUSPENDED</option>
                                </select>
                            </div>
                            <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
                                <button type="submit" className="lime-btn" style={{ flex: 1, padding: 12 }}>Update Status</button>
                                <button type="button" className="text-btn" style={{ flex: 1, border: '1px solid #333', borderRadius: 4 }} onClick={() => setEditingSupplier(null)}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default AdminSuppliersPage;
