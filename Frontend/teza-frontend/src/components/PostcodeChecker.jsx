import React, { useState } from 'react';
import './PostcodeChecker.css';

const API_BASE = 'http://localhost:3000';

const PostcodeChecker = () => {
    const [postcode, setPostcode] = useState('');
    const [result, setResult] = useState(null); // { type: 'success' | 'error', message: string, data?: any }
    const [loading, setLoading] = useState(false);

    const checkCoverage = async (e) => {
        e.preventDefault();
        if (!postcode) return;

        setLoading(true);
        setResult(null);

        try {
            // Trim and format postcode for the API
            const formattedCode = postcode.replace(/\s+/g, '').toUpperCase();

            const res = await fetch(`${API_BASE}/postcodes/check/${formattedCode}`);
            const data = await res.json();

            if (res.ok) {
                setResult({
                    type: 'success',
                    message: `Great news! We deliver to ${data.code}.`,
                    data: data
                });
            } else {
                setResult({
                    type: 'error',
                    message: data.message || 'Delivery is not currently available in this area.'
                });
            }
        } catch (error) {
            setResult({
                type: 'error',
                message: 'Unable to check delivery status right now. Please try again.'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="postcode-checker-container">
            <h3 className="pc-title">Check Delivery Availability</h3>
            <p className="pc-subtitle">Enter your postcode to see if we deliver premium beef to your area.</p>

            <form onSubmit={checkCoverage} className="pc-form">
                <input
                    type="text"
                    className="pc-input"
                    placeholder="e.g. SW1A 1AA"
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    required
                />
                <button type="submit" className="lime-btn pc-btn" disabled={loading}>
                    {loading ? 'CHECKING...' : 'CHECK'}
                </button>
            </form>

            {result && (
                <div className={`pc-result-banner ${result.type}`}>
                    <p><strong>{result.message}</strong></p>
                    {result.type === 'success' && result.data && (
                        <div className="pc-result-details">
                            <span>Delivery Charge: £{Number(result.data.deliveryCharge).toFixed(2)}</span>
                            <span>Min. Order: £{Number(result.data.minimumOrder).toFixed(2)}</span>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default PostcodeChecker;
