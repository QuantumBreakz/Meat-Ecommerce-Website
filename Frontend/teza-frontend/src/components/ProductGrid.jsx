import React from 'react';
import './ProductGrid.css';

const MOCK_PRODUCTS = [
    {
        id: 1,
        title: "WHOLE BEEF (CARCASS)",
        imageUrl: "https://plus.unsplash.com/premium_photo-1723672929404-36ba6ed8ab50?q=80&w=800",
        desc: "Premium HMC-certified whole beef parts. Cleaned, fully prepared, perfect for commercial roasting or deep freezing.",
    },
    {
        id: 2,
        title: "RIBEYE STEAK",
        imageUrl: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=600",
        desc: "Thick-cut, well-marbled beef ribeye. Packed individually under strict cold-chain.",
    },
    {
        id: 3,
        title: "TENDERLOIN",
        imageUrl: "https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=600",
        desc: "The most tender cut of beef sourced from British farms. Dry-aged for superior flavor.",
    },
    {
        id: 4,
        title: "PREMIUM MINCE",
        imageUrl: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?q=80&w=600",
        desc: "Coarse or fine ground beef mince. Configurable fat levels (Lean, Standard, Extra Lean).",
    },
    {
        id: 5,
        title: "BEEF BRISKET",
        imageUrl: "https://images.unsplash.com/photo-1565299715199-866c917206bb?q=80&w=600",
        desc: "Slow-roast ready Halal brisket. Richly flavoured and extremely tender when cooked slowly.",
    }
];

const ProductGrid = () => {
    const mainProduct = MOCK_PRODUCTS[0];
    const subProducts = MOCK_PRODUCTS.slice(1, 5);

    return (
        <section className="figma-product-section" id="product">
            <div className="container">
                <div className="figma-section-header">
                    <h2>OUR PRODUCT</h2>
                    <button className="lime-btn figma-small-btn">SEE ALL PRODUCTS {'>'}</button>
                </div>

                <div className="figma-product-layout">
                    <div className="figma-product-left">
                        <div className="figma-product-card figma-large-card">
                            <div className="figma-card-img" style={{ backgroundImage: `url(${mainProduct.imageUrl})` }}></div>
                            <div className="figma-card-content">
                                <h3>{mainProduct.title}</h3>
                                <p>{mainProduct.desc}</p>
                                <a href="#" className="figma-more-info">MORE INFO {'>'}</a>
                            </div>
                        </div>
                    </div>

                    <div className="figma-product-right">
                        {subProducts.map(prod => (
                            <div key={prod.id} className="figma-product-card figma-small-product">
                                <div className="figma-card-img" style={{ backgroundImage: `url(${prod.imageUrl})` }}></div>
                                <div className="figma-card-content">
                                    <h3>{prod.title}</h3>
                                    <p>{prod.desc}</p>
                                    <a href="#" className="figma-more-info">MORE INFO {'>'}</a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductGrid;
