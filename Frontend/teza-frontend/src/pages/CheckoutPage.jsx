import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './CheckoutPage.css';

const API_BASE = 'http://localhost:3000';

const CheckoutPage = () => {
    const { items, subtotal, deliveryFee, total, clearCart } = useCart();
    const { user, token } = useAuth();
    const navigate = useNavigate();

    const [step, setStep] = useState(1); // 1: Review, 2: Address, 3: Payment
    const [address, setAddress] = useState({ line1: '', line2: '', postcode: '', deliveryInstructions: '' });
    const [guestEmail, setGuestEmail] = useState('');
    const [guestPhone, setGuestPhone] = useState('');
    const [processing, setProcessing] = useState(false);
    const [orderResult, setOrderResult] = useState(null);

    const handlePlaceOrder = async () => {
        setProcessing(true);
        try {
            const orderPayload = {
                guestEmail: user ? undefined : guestEmail,
                guestPhone: user ? undefined : guestPhone,
                subtotal, deliveryFee, totalAmount: total,
                items: {
                    create: items.map(i => ({
                        productId: i.product.id,
                        quantity: i.quantity,
                        priceAtTime: i.unitPrice,
                        weight: i.customisations.weight,
                        cutType: i.customisations.cutType,
                        fatPreference: i.customisations.fatPreference,
                        bonePreference: i.customisations.bonePreference,
                        packingStyle: i.customisations.packingStyle,
                        specialNotes: i.customisations.specialNotes,
                        texture: i.customisations.texture || null,
                        grind: i.customisations.grind || null,
                        mincedFatLevel: i.customisations.mincedFatLevel || null,
                    }))
                },
                address: { create: address },
                supplier: { connect: { id: items[0]?.product?.supplierId } },
                orderNumber: `TEZA-${Date.now()}`,
            };

            const headers = { 'Content-Type': 'application/json' };
            if (token) headers.Authorization = `Bearer ${token}`;

            const res = await fetch(`${API_BASE}/orders`, { method: 'POST', headers, body: JSON.stringify(orderPayload) });
            const data = await res.json();
            setOrderResult(data);
            clearCart();
        } catch (err) {
            console.error(err);
        }
        setProcessing(false);
    };

    if (orderResult) {
        return (
            <section className="checkout-page">
                <div className="container">
                    <div className="order-success">
                        <div className="success-icon">✓</div>
                        <h1>Order Confirmed!</h1>
                        <p>Your order <strong>{orderResult.orderNumber}</strong> has been placed.</p>
                        <p className="success-sub">You'll receive SMS updates as your order progresses.</p>
                        <button className="lime-btn" onClick={() => navigate(`/orders/${orderResult.id}`)}>Track Order</button>
                    </div>
                </div>
            </section>
        );
    }

    if (items.length === 0) {
        return (
            <section className="checkout-page">
                <div className="container">
                    <div className="empty-cart">
                        <h1>Your Cart is Empty</h1>
                        <p>Browse our products and add some premium cuts.</p>
                        <button className="lime-btn" onClick={() => navigate('/products')}>Browse Products</button>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="checkout-page">
            <div className="container">
                <div className="checkout-steps">
                    <div className={`step-indicator ${step >= 1 ? 'active' : ''}`}>1. Review</div>
                    <div className={`step-indicator ${step >= 2 ? 'active' : ''}`}>2. Delivery</div>
                    <div className={`step-indicator ${step >= 3 ? 'active' : ''}`}>3. Payment</div>
                </div>

                {step === 1 && (
                    <div className="checkout-review">
                        <h2>Review Your Order</h2>
                        {items.map(item => (
                            <div key={item.id} className="checkout-item">
                                <div className="item-info">
                                    <h3>{item.product.name}</h3>
                                    <p className="item-customs">
                                        {item.customisations.weight} · {item.customisations.cutType} · {item.customisations.fatPreference} · {item.customisations.packingStyle}
                                    </p>
                                    {item.customisations.specialNotes && <p className="item-notes">Note: {item.customisations.specialNotes}</p>}
                                </div>
                                <div className="item-price">
                                    <span>×{item.quantity}</span>
                                    <strong>£{(item.unitPrice * item.quantity).toFixed(2)}</strong>
                                </div>
                            </div>
                        ))}
                        <div className="price-summary">
                            <div><span>Subtotal</span><span>£{subtotal.toFixed(2)}</span></div>
                            <div><span>Delivery</span><span>£{deliveryFee.toFixed(2)}</span></div>
                            <div className="total-row"><span>Total</span><span>£{total.toFixed(2)}</span></div>
                        </div>
                        <button className="lime-btn next-btn" onClick={() => setStep(2)}>Continue to Delivery →</button>
                    </div>
                )}

                {step === 2 && (
                    <div className="checkout-delivery">
                        <h2>Delivery Details</h2>
                        {!user && (
                            <div className="guest-fields">
                                <input placeholder="Email Address" value={guestEmail} onChange={e => setGuestEmail(e.target.value)} />
                                <input placeholder="Phone Number" value={guestPhone} onChange={e => setGuestPhone(e.target.value)} />
                            </div>
                        )}
                        <input placeholder="Address Line 1 *" value={address.line1} onChange={e => setAddress({ ...address, line1: e.target.value })} />
                        <input placeholder="Address Line 2" value={address.line2} onChange={e => setAddress({ ...address, line2: e.target.value })} />
                        <input placeholder="Postcode *" value={address.postcode} onChange={e => setAddress({ ...address, postcode: e.target.value })} />
                        <textarea placeholder="Delivery Instructions (optional)" value={address.deliveryInstructions} onChange={e => setAddress({ ...address, deliveryInstructions: e.target.value })} />
                        <div className="step-buttons">
                            <button className="outline-btn" onClick={() => setStep(1)}>← Back</button>
                            <button className="lime-btn" onClick={() => setStep(3)} disabled={!address.line1 || !address.postcode}>Continue to Payment →</button>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="checkout-payment">
                        <h2>Payment</h2>
                        <div className="payment-placeholder">
                            <p>Stripe payment integration will process securely via the backend.</p>
                            <p className="total-highlight">Total: £{total.toFixed(2)}</p>
                        </div>
                        <div className="step-buttons">
                            <button className="outline-btn" onClick={() => setStep(2)}>← Back</button>
                            <button className="lime-btn" onClick={handlePlaceOrder} disabled={processing}>
                                {processing ? 'Processing...' : `Place Order — £${total.toFixed(2)}`}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default CheckoutPage;
