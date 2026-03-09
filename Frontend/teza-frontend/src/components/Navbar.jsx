import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const { user } = useAuth();
    const { items } = useCart();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container nav-container">
                <div className="nav-left">
                    <Link to="/" className="logo-box">
                        <span className="logo-text">TEZA</span>
                    </Link>
                    <ul className="nav-links">
                        <li><Link to="/">HOME</Link></li>
                        <li><a href="/#about">ABOUT</a></li>
                        <li><Link to="/products">PRODUCT</Link></li>
                        <li><a href="/#contact">CONTACT</a></li>
                    </ul>
                </div>

                <div className="nav-right">
                    <Link to="/checkout" className="icon-btn cart-icon" aria-label="Cart">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle>
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                        </svg>
                        {items.length > 0 && <span className="cart-badge">{items.length}</span>}
                    </Link>
                    {user ? (
                        <Link to="/account" className="icon-btn" aria-label="Account">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>
                            </svg>
                        </Link>
                    ) : (
                        <Link to="/login" className="lime-btn" style={{ padding: '8px 18px', fontSize: 12 }}>LOG IN</Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
