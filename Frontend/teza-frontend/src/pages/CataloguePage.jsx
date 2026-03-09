import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './CataloguePage.css';

const API_BASE = 'http://localhost:3000';
const CATEGORIES = ['ALL', 'BEEF', 'LAMB', 'POULTRY', 'GOAT'];

const CataloguePage = () => {
    const [products, setProducts] = useState([]);
    const [activeCategory, setActiveCategory] = useState('ALL');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const url = activeCategory === 'ALL'
            ? `${API_BASE}/products`
            : `${API_BASE}/products?category=${activeCategory}`;
        setLoading(true);
        fetch(url)
            .then(r => r.json())
            .then(data => { setProducts(Array.isArray(data) ? data : []); setLoading(false); })
            .catch(() => setLoading(false));
    }, [activeCategory]);

    return (
        <section className="catalogue-page">
            <div className="container">
                <h1 className="page-title">Our Products</h1>
                <p className="page-subtitle">Premium HMC-certified halal meat, delivered fresh to your door.</p>

                <div className="category-tabs">
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            className={`tab-btn ${activeCategory === cat ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div className="loading-spinner">Loading...</div>
                ) : products.length === 0 ? (
                    <div className="empty-state">
                        <p>No products found in this category yet.</p>
                    </div>
                ) : (
                    <div className="catalogue-grid">
                        {products.map(product => (
                            <Link to={`/products/${product.id}`} key={product.id} className="catalogue-card">
                                <div className="catalogue-card-img">
                                    <span className="category-badge">{product.category}</span>
                                </div>
                                <div className="catalogue-card-body">
                                    <h3>{product.name}</h3>
                                    <p className="product-desc">{product.description || 'Fresh premium cut.'}</p>
                                    <div className="card-footer">
                                        <span className="price">£{Number(product.basePrice).toFixed(2)}</span>
                                        <span className="view-link">View Details →</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default CataloguePage;
