import React from 'react';
import Hero from '../components/Hero';
import Gallery from '../components/Gallery';
import AboutUs from '../components/AboutUs';
import ProductGrid from '../components/ProductGrid';

const HomePage = () => {
    return (
        <div style={{ backgroundColor: '#212121' }}>
            <Hero />
            <Gallery />
            <AboutUs />
            <ProductGrid />
        </div>
    );
};

export default HomePage;
