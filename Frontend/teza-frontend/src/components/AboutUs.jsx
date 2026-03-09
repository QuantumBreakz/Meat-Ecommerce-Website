import React from 'react';
import './AboutUs.css';

const AboutUs = () => {
    return (
        <section className="figma-about" id="about">
            <div className="container figma-about-container">
                <div className="figma-about-image" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1606677661991-446cea8ee182?q=80&w=1000')` }}>
                    <div className="figma-illustration-overlay">
                        <h3>Beef Cuts</h3>
                    </div>
                </div>

                <div className="figma-about-content">
                    <h2>ABOUT US</h2>
                    <p>
                        We are a supplier of fresh and quality beef meat
                        with the brand name <strong>Teza</strong>. We are here to meet
                        your animal protein needs, hygienically packaged,
                        halal and of good quality.
                    </p>
                    <p>
                        We market products in the form of whole cuts
                        measuring 0.8-1kg, boneless briskets, boneless sirloin,
                        and portions such as ribeye, short ribs,
                        tenderloin, and other products, namely mince,
                        fat, bones.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default AboutUs;
