import React from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import './AdminLayout.css';
import { useAuth } from '../../context/AuthContext';

const AdminLayout = ({ children }) => {
    const location = useLocation();
    const { token, user, logout } = useAuth();

    // In a real app we'd use a dedicated Guard component, but this works for simple protection
    if (!token || (user?.role !== 'SUPER_ADMIN' && user?.role !== 'OPS_ADMIN')) {
        return <div style={{ color: 'white', padding: 40 }}>Access Denied. Please login via <Link to="/admin/login" style={{ color: 'lime' }}>/admin/login</Link></div>;
    }

    return (
        <div className="admin-layout">
            <AdminSidebar />
            <div className="admin-main-content">
                <header className="admin-header">
                    <h2>Admin Portal</h2>
                    <div className="admin-user-profile">
                        <span className="admin-avatar">A</span>
                        <span>Super Admin</span>
                    </div>
                </header>
                <main className="admin-page-container">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
