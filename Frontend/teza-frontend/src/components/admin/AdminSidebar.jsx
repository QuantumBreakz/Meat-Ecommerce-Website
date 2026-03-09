import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const AdminSidebar = () => {
    const location = useLocation();

    const NAV_ITEMS = [
        { path: '/admin', label: 'Dashboard', icon: '📊' },
        { path: '/admin/orders', label: 'Orders', icon: '📦' },
        { path: '/admin/products', label: 'Products', icon: '🥩' },
        { path: '/admin/suppliers', label: 'Suppliers', icon: '🚚' },
        { path: '/admin/customers', label: 'Customers', icon: '👥' },
        { path: '/admin/postcodes', label: 'Postcodes', icon: '📍' },
        { path: '/admin/users', label: 'System Users', icon: '🔐' },
    ];

    return (
        <aside className="admin-sidebar">
            <div className="admin-sidebar-header">
                <span className="admin-logo">TEZA</span>
                <span className="admin-badge">ADMIN</span>
            </div>

            <nav className="admin-nav">
                {NAV_ITEMS.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`admin-nav-link ${location.pathname === item.path ? 'active' : ''}`}
                    >
                        <span className="nav-icon">{item.icon}</span>
                        {item.label}
                    </Link>
                ))}
            </nav>

            <div className="admin-sidebar-footer">
                <Link to="/" className="back-to-site-link">
                    &larr; Back to Main Site
                </Link>
            </div>
        </aside>
    );
};

export default AdminSidebar;
