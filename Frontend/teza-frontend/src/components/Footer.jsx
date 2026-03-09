import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="figma-footer" id="contact">
            <div className="container figma-footer-container">
                <div className="figma-footer-brand">
                    <div className="figma-footer-logo">TEZA</div>
                    <h2>Teza, LTD</h2>
                    <p>
                        Ruko Plaza Indah D3/49<br />
                        Jl. Boulevard Timur Raya,<br />
                        Kelapa Tiga, Jakarta Timur 14250
                    </p>
                    <p className="figma-phone">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                        </svg>
                        0811 111 111 111
                    </p>
                </div>

                <div className="figma-footer-links">
                    <div className="figma-links-col">
                        <h3>Related Links</h3>
                        <ul>
                            <li><a href="#">Home</a></li>
                            <li><a href="#about">About</a></li>
                            <li><a href="#product">Product</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>

                    <div className="figma-socials-col">
                        <h3>Follow us</h3>
                        <div className="figma-social-icons">
                            <a href="#" aria-label="Facebook">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                            </a>
                            <a href="#" aria-label="Instagram">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                            </a>
                            <a href="#" aria-label="Twitter">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="figma-footer-newsletter">
                    <h3>Subscribe to the News</h3>
                    <p>Email subscription is an opportunity to receive an interesting newsletter from a website.</p>
                    <form className="figma-newsletter-form" onSubmit={(e) => e.preventDefault()}>
                        <input type="email" placeholder="Email Address" required />
                        <button type="submit" className="lime-btn figma-submit-btn">SUBMIT</button>
                    </form>
                </div>
            </div>

            <div className="figma-footer-bottom">
                <div className="container figma-bottom-container">
                    <span>© 2022 All Rights Reserved</span>
                    <span>Privacy Policy | Terms & Conditions</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
