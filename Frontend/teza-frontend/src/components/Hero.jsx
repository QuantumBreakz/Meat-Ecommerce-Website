import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useNavigate } from 'react-router-dom';
import PostcodeChecker from './PostcodeChecker';
import './Hero.css';

gsap.registerPlugin(useGSAP);

const HERO_IMAGES = [
    "https://plus.unsplash.com/premium_photo-1726138640100-37e644d59628?q=80&w=2000",
    "https://images.unsplash.com/photo-1690983323238-0b91789e1b5a?q=80&w=2000",
    "https://images.unsplash.com/photo-1600180786608-28d06391d25c?q=80&w=2000",
    "https://plus.unsplash.com/premium_photo-1723672929404-36ba6ed8ab50?q=80&w=2000",
    "https://images.unsplash.com/photo-1546964124-0cce460f38ef?q=80&w=2000"
];

const Hero = () => {
    const heroRef = useRef(null);
    const contentRef = useRef(null);
    const navigate = useNavigate();
    const [currentBg, setCurrentBg] = useState(0);

    // Rotate background image every 6 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentBg((prev) => (prev + 1) % HERO_IMAGES.length);
        }, 6000);
        return () => clearInterval(interval);
    }, []);

    useGSAP(() => {
        const tl = gsap.timeline();
        tl.fromTo(contentRef.current.children,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power3.out" }
        );
    }, { scope: heroRef });

    return (
        <section className="figma-hero" ref={heroRef} style={{ backgroundImage: `url(${HERO_IMAGES[currentBg]})` }}>
            <div className="figma-hero-overlay"></div>

            <div className="container figma-hero-container">
                <div className="figma-hero-content" ref={contentRef}>
                    <h1 className="figma-hero-title">
                        THE ONLY MEAT<br />
                        YOU'LL EVER NEED
                    </h1>

                    <button className="lime-btn figma-hero-btn" onClick={() => navigate('/products')}>
                        BUY NOW
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                    </button>

                    <div className="figma-feature-section">
                        <PostcodeChecker />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
