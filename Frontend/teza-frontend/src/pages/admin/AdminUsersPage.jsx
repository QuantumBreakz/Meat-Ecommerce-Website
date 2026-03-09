import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';

const API_BASE = 'http://localhost:3000';

const AdminUsersPage = () => {
    const { token } = useAuth();
    const [users, setUsers] = useState([]);

    const fetchUsers = () => {
        fetch(`${API_BASE}/users`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(r => r.json())
            .then(d => setUsers(Array.isArray(d) ? d : []))
            .catch(() => { });
    };

    useEffect(() => {
        if (token) fetchUsers();
    }, [token]);

    return (
        <>
            <div className="admin-page-header">
                <h1 className="admin-page-title">System Users</h1>
            </div>

            <div className="admin-card">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Created At</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(u => (
                            <tr key={u.id}>
                                <td><strong>{u.email}</strong></td>
                                <td>{u.role}</td>
                                <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                            </tr>
                        ))}
                        {users.length === 0 && (
                            <tr><td colSpan="3">No users found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default AdminUsersPage;
