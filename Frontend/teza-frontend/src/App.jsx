import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

/* Pages */
import HomePage from './pages/HomePage';
import CataloguePage from './pages/CataloguePage';
import ProductDetailPage from './pages/ProductDetailPage';
import CheckoutPage from './pages/CheckoutPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import MyOrdersPage from './pages/MyOrdersPage';
import AccountPage from './pages/AccountPage';

/* Supplier */
import SupplierLogin from './pages/supplier/SupplierLogin';
import SupplierOrdersPage from './pages/supplier/SupplierOrdersPage';
import SupplierOrderDetailPage from './pages/supplier/SupplierOrderDetailPage';

/* Admin */
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminOrdersPage from './pages/admin/AdminOrdersPage';
import AdminProductsPage from './pages/admin/AdminProductsPage';
import AdminSuppliersPage from './pages/admin/AdminSuppliersPage';
import AdminCustomersPage from './pages/admin/AdminCustomersPage';
import AdminPostcodesPage from './pages/admin/AdminPostcodesPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminOrderDetailPage from './pages/admin/AdminOrderDetailPage';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminLayout from './components/admin/AdminLayout';

import './App.css';

function App() {
    return (
        <AuthProvider>
            <CartProvider>
                <BrowserRouter>
                    <Routes>
                        {/* Public / Customer */}
                        <Route path="/" element={<><Navbar /><HomePage /><Footer /></>} />
                        <Route path="/products" element={<><Navbar /><CataloguePage /><Footer /></>} />
                        <Route path="/products/:id" element={<><Navbar /><ProductDetailPage /><Footer /></>} />
                        <Route path="/checkout" element={<><Navbar /><CheckoutPage /></>} />
                        <Route path="/login" element={<><Navbar /><LoginPage /></>} />
                        <Route path="/register" element={<><Navbar /><RegisterPage /></>} />
                        <Route path="/orders/:id" element={<><Navbar /><OrderTrackingPage /><Footer /></>} />
                        <Route path="/account/orders" element={<><Navbar /><MyOrdersPage /><Footer /></>} />
                        <Route path="/account" element={<><Navbar /><AccountPage /><Footer /></>} />

                        {/* Supplier Dashboard */}
                        <Route path="/supplier/login" element={<SupplierLogin />} />
                        <Route path="/supplier/orders" element={<SupplierOrdersPage />} />
                        <Route path="/supplier/orders/:id" element={<SupplierOrderDetailPage />} />

                        {/* Admin Panel */}
                        <Route path="/admin">
                            <Route path="login" element={<AdminLoginPage />} />
                            <Route element={<AdminLayout />}>
                                <Route index element={<AdminDashboardPage />} />
                                <Route path="orders" element={<AdminOrdersPage />} />
                                <Route path="orders/:id" element={<AdminOrderDetailPage />} />
                                <Route path="products" element={<AdminProductsPage />} />
                                <Route path="suppliers" element={<AdminSuppliersPage />} />
                                <Route path="customers" element={<AdminCustomersPage />} />
                                <Route path="postcodes" element={<AdminPostcodesPage />} />
                                <Route path="users" element={<AdminUsersPage />} />
                            </Route>
                        </Route>
                    </Routes>
                </BrowserRouter>
            </CartProvider>
        </AuthProvider>
    );
}

export default App;
