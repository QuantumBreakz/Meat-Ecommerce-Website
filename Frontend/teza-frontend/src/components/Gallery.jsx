import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Gallery.css';

gsap.registerPlugin(ScrollTrigger);

const Gallery = () => {
    const sectionRef = useRef(null);

    useGSAP(() => {
        const items = gsap.utils.toArray('.heritage-reveal');

        items.forEach((item) => {
            gsap.fromTo(item,
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: item,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });
    }, { scope: sectionRef });

    return (
        <section className="heritage-section" ref={sectionRef}>
            <div className="container heritage-container">
                <div className="heritage-header heritage-reveal">
                    <h2>OUR HERITAGE</h2>
                    <p>Decades of mastery in fine butchery. We hand-select the finest cattle and dry-age our beef to perfection, ensuring every cut delivers an uncompromising dining experience.</p>
                </div>

                <div className="heritage-grid">
                    <div className="heritage-item large heritage-reveal">
                        <div className="heritage-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=1200')" }}></div>
                        <div className="heritage-content">
                            <h3>Artisan Dry-Aging</h3>
                            <p>Our bespoke dry-aging process concentrates flavor and tenderizes the meat, developing complex, nutty profiles that define our premium steaks.</p>
                        </div>
                    </div>

                    <div className="heritage-item small heritage-reveal">
                        <div className="heritage-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1546964124-0cce460f38ef?q=80&w=800')" }}></div>
                    </div>

                    <div className="heritage-item small heritage-reveal">
                        <div className="heritage-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1558030089-02acba3c214e?q=80&w=800')" }}></div>
                    </div>

                    <div className="heritage-item text-block heritage-reveal">
                        <h3>Ethical & Traceable</h3>
                        <p>We work exclusively with ethical British farms. Every cut is 100% farm-traceable, ensuring the highest standards of animal welfare and sustainable practices.</p>
                        <a href="#about" className="lime-btn heritage-link">LEARN MORE</a>
                    </div>

                    <div className="heritage-item medium heritage-reveal">
                        <div className="heritage-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?q=80&w=1000')" }}></div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Gallery;
