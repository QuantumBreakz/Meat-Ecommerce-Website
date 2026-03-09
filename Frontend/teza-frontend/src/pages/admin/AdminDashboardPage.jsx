import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import './AdminDashboard.css';

const API_BASE = 'http://localhost:3000';

const AdminDashboardPage = () => {
    const { token } = useAuth();
    const [stats, setStats] = useState({ orders: 0, suppliers: 0, customers: 0, products: 0, users: 0 });

    useEffect(() => {
        if (!token) return;
        const h = { Authorization: `Bearer ${token}` };
        Promise.all([
            fetch(`${API_BASE}/orders`, { headers: h }).then(r => r.json()),
            fetch(`${API_BASE}/suppliers`, { headers: h }).then(r => r.json()),
            fetch(`${API_BASE}/customers`, { headers: h }).then(r => r.json()),
            fetch(`${API_BASE}/products`).then(r => r.json()),
            fetch(`${API_BASE}/users`, { headers: h }).then(r => r.json()),
        ]).then(([orders, suppliers, customers, products, users]) => {
            setStats({
                orders: Array.isArray(orders) ? orders.length : 0,
                suppliers: Array.isArray(suppliers) ? suppliers.length : 0,
                customers: Array.isArray(customers) ? customers.length : 0,
                products: Array.isArray(products) ? products.length : 0,
                users: Array.isArray(users) ? users.length : 0,
            });
        }).catch(() => { });
    }, [token]);

    return (
        <>
            <div className="admin-page-header">
                <h1 className="admin-page-title">Dashboard Overview</h1>
            </div>

            <div className="admin-stat-grid">
                <div className="admin-card stat-card">
                    <h4>Total Revenue</h4>
                    <div className="stat-value text-lime">£14,230.50</div>
                    <div className="stat-delta positive">+12.5% from last month</div>
                </div>
                <div className="admin-card stat-card">
                    <h4>Active Orders</h4>
                    <div className="stat-value">{stats.orders}</div>
                    <div className="stat-delta">Requires processing</div>
                </div>
                <div className="admin-card stat-card">
                    <h4>Total Products</h4>
                    <div className="stat-value">{stats.products}</div>
                    <div className="stat-delta text-lime">Live in catalogue</div>
                </div>
                <div className="admin-card stat-card">
                    <h4>Registered Customers</h4>
                    <div className="stat-value">{stats.customers}</div>
                    <div className="stat-delta positive">+42 this week</div>
                </div>
            </div>

            <div className="dashboard-metrics">
                <div className="admin-card flex-2">
                    <h3>Recent Activity</h3>
                    <table className="admin-table mt-4">
                        <thead>
                            <tr>
                                <th>Action</th>
                                <th>Entity</th>
                                <th>Time</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong className="text-lime">New Order</strong> #1042 placed</td>
                                <td>Customer: John Doe</td>
                                <td>10 mins ago</td>
                            </tr>
                            <tr>
                                <td><strong>Supplier Status</strong> updated</td>
                                <td>Farm Trace Ltd</td>
                                <td>1 hour ago</td>
                            </tr>
                            <tr>
                                <td><strong>Product Added</strong>: Premium Wagyu</td>
                                <td>Admin: You</td>
                                <td>5 hours ago</td>
                            </tr>
                            <tr>
                                <td><strong>Stock Alert</strong>: Ribeye Steak</td>
                                <td>System</td>
                                <td>1 day ago</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="admin-card flex-1">
                    <h3>Quick Actions</h3>
                    <div className="quick-action-list mt-4">
                        <button className="dashboard-action-btn">Add New Product +</button>
                        <button className="dashboard-action-btn">Register Supplier +</button>
                        <button className="dashboard-action-btn">Generate Report &rarr;</button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AdminDashboardPage;
