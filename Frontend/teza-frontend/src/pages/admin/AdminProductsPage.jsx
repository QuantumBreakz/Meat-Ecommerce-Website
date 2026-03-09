import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';

const API_BASE = 'http://localhost:3000';

const AdminProductsPage = () => {
    const { token } = useAuth();
    const [products, setProducts] = useState([]);
    const [form, setForm] = useState({ name: '', category: 'BEEF', basePrice: '', description: '', supplierId: '' });

    // Edit Modal State
    const [editingProduct, setEditingProduct] = useState(null);
    const [editForm, setEditForm] = useState({ name: '', category: 'BEEF', basePrice: '', status: 'AVAILABLE' });

    const fetchProducts = () => {
        fetch(`${API_BASE}/products`)
            .then(r => r.json())
            .then(d => setProducts(Array.isArray(d) ? d : []))
            .catch(() => { });
    };

    useEffect(() => { fetchProducts(); }, []);

    const handleCreate = async (e) => {
        e.preventDefault();
        await fetch(`${API_BASE}/products`, {
            method: 'POST',
            headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...form, basePrice: Number(form.basePrice), supplier: { connect: { id: form.supplierId } } })
        });
        setForm({ name: '', category: 'BEEF', basePrice: '', description: '', supplierId: '' });
        fetchProducts();
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this product?')) return;
        await fetch(`${API_BASE}/products/${id}`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` }
        });
        fetchProducts();
    };

    const startEdit = (product) => {
        setEditingProduct(product.id);
        setEditForm({
            name: product.name,
            category: product.category,
            basePrice: product.basePrice,
            status: product.status || 'AVAILABLE'
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        await fetch(`${API_BASE}/products/${editingProduct}`, {
            method: 'PATCH',
            headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({
                ...editForm,
                basePrice: Number(editForm.basePrice)
            })
        });
        setEditingProduct(null);
        fetchProducts();
    };

    return (
        <>
            <div className="admin-page-header">
                <div>
                    <h1 className="admin-page-title">Products Catalogue</h1>
                    <p style={{ color: '#888', marginTop: 8 }}>{products.length} items currently managed.</p>
                </div>
            </div>

            <div className="admin-card" style={{ marginBottom: 32 }}>
                <h3 style={{ marginBottom: 16, fontSize: 16 }}>Add New Product</h3>
                <form onSubmit={handleCreate} className="admin-inline-form">
                    <input className="admin-input" placeholder="Product Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                    <select className="admin-input" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                        <option>BEEF</option><option>LAMB</option><option>POULTRY</option><option>VEAL</option>
                    </select>
                    <input className="admin-input" placeholder="Base Price (£)" type="number" step="0.01" value={form.basePrice} onChange={e => setForm({ ...form, basePrice: e.target.value })} required />
                    <input className="admin-input" placeholder="Supplier ID (UUID)" value={form.supplierId} onChange={e => setForm({ ...form, supplierId: e.target.value })} required />
                    <button type="submit" className="lime-btn admin-submit-btn">Create Product</button>
                </form>
            </div>

            <div className="admin-card">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Product Details</th>
                            <th>Category</th>
                            <th>Base Price</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(p => (
                            <tr key={p.id}>
                                <td>
                                    <strong style={{ color: '#fff', fontSize: 14 }}>{p.name}</strong><br />
                                    <span style={{ fontSize: 11, color: '#666' }}>ID: {p.id.split('-')[0]}</span>
                                </td>
                                <td><span className={`status-badge ${p.category.toLowerCase()}`}>{p.category}</span></td>
                                <td>£{Number(p.basePrice).toFixed(2)}</td>
                                <td><span style={{ color: p.status === 'AVAILABLE' ? '#4CAF50' : '#888' }}>{p.status}</span></td>
                                <td>
                                    <button className="text-btn" onClick={() => startEdit(p)} style={{ color: 'var(--accent-lime)', marginRight: 12 }}>Edit</button>
                                    <button className="text-btn" onClick={() => handleDelete(p.id)} style={{ color: '#eb5757' }}>Delete</button>
                                </td>
                            </tr>
                        ))}
                        {products.length === 0 && (
                            <tr><td colSpan="5">No products found. Add your first product above.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Edit Modal Override */}
            {editingProduct && (
                <div className="admin-modal-overlay">
                    <div className="admin-modal-content admin-card">
                        <h3 style={{ marginBottom: 20 }}>Edit Product</h3>
                        <form onSubmit={handleUpdate} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: 8, fontSize: 12, color: '#888' }}>Product Name</label>
                                <input className="admin-input" style={{ width: '100%' }} value={editForm.name} onChange={e => setEditForm({ ...editForm, name: e.target.value })} required />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: 8, fontSize: 12, color: '#888' }}>Category</label>
                                <select className="admin-input" style={{ width: '100%' }} value={editForm.category} onChange={e => setEditForm({ ...editForm, category: e.target.value })}>
                                    <option>BEEF</option><option>LAMB</option><option>POULTRY</option><option>VEAL</option>
                                </select>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: 8, fontSize: 12, color: '#888' }}>Base Price (£)</label>
                                <input className="admin-input" style={{ width: '100%' }} type="number" step="0.01" value={editForm.basePrice} onChange={e => setEditForm({ ...editForm, basePrice: e.target.value })} required />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: 8, fontSize: 12, color: '#888' }}>Status</label>
                                <select className="admin-input" style={{ width: '100%' }} value={editForm.status} onChange={e => setEditForm({ ...editForm, status: e.target.value })}>
                                    <option>AVAILABLE</option><option>OUT_OF_STOCK</option><option>LIVE</option><option>HIDDEN</option>
                                </select>
                            </div>
                            <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
                                <button type="submit" className="lime-btn" style={{ flex: 1, padding: 12 }}>Save Changes</button>
                                <button type="button" className="text-btn" style={{ flex: 1, border: '1px solid #333', borderRadius: 4 }} onClick={() => setEditingProduct(null)}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default AdminProductsPage;
