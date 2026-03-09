import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductDetailPage.css';

const API_BASE = 'http://localhost:3000';
const WEIGHTS = ['500g', '1kg', '1.5kg', '2kg'];
const CUT_TYPES = ['Standard', 'Cubed', 'Strips', 'Sliced', 'Minced'];
const FAT_PREFS = ['Standard', 'Lean', 'No Fat'];
const BONE_PREFS = ['Bone In', 'Boneless'];
const PACKING_STYLES = ['Single Pack', 'Individually Packed'];
const TEXTURES = ['Fine', 'Medium', 'Coarse'];
const GRINDS = ['Once', 'Twice'];
const FAT_LEVELS = ['Standard', 'Lean', 'Extra Lean'];

const ProductDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addItem } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    const [weight, setWeight] = useState('1kg');
    const [cutType, setCutType] = useState('Standard');
    const [fatPreference, setFatPreference] = useState('Standard');
    const [bonePreference, setBonePreference] = useState('Bone In');
    const [packingStyle, setPackingStyle] = useState('Single Pack');
    const [specialNotes, setSpecialNotes] = useState('');
    const [quantity, setQuantity] = useState(1);

    // Mince-specific
    const [texture, setTexture] = useState('Medium');
    const [grind, setGrind] = useState('Once');
    const [fatLevel, setFatLevel] = useState('Standard');

    const isMince = product?.name?.toLowerCase().includes('mince');

    useEffect(() => {
        fetch(`${API_BASE}/products/${id}`)
            .then(r => r.json())
            .then(data => { setProduct(data); setLoading(false); })
            .catch(() => setLoading(false));
    }, [id]);

    const calculateExtra = () => {
        let extra = 0;
        if (weight === '2kg' || weight === '1.5kg') extra += 3;
        if (fatPreference === 'No Fat') extra += 1;
        if (packingStyle === 'Individually Packed') extra += 2;
        return extra;
    };

    const handleAddToCart = () => {
        const customisations = {
            weight, cutType, fatPreference, bonePreference, packingStyle, specialNotes,
            extraCost: calculateExtra(),
            ...(isMince ? { texture, grind, mincedFatLevel: fatLevel } : {})
        };
        addItem(product, customisations, quantity);
        navigate('/checkout');
    };

    if (loading) return <div className="detail-page"><div className="container"><p className="loading-spinner">Loading...</p></div></div>;
    if (!product) return <div className="detail-page"><div className="container"><p>Product not found.</p></div></div>;

    const totalPrice = (Number(product.basePrice) + calculateExtra()) * quantity;

    return (
        <section className="detail-page">
            <div className="container detail-container">
                <div className="detail-image">
                    <span className="category-badge">{product.category}</span>
                </div>

                <div className="detail-info">
                    <h1>{product.name}</h1>
                    <p className="detail-desc">{product.description || 'Fresh premium halal cut.'}</p>
                    <p className="base-price">From £{Number(product.basePrice).toFixed(2)}</p>

                    <div className="customisation-section">
                        <h2>Customise Your Order</h2>

                        <div className="option-group">
                            <label>Weight</label>
                            <div className="option-pills">
                                {WEIGHTS.map(w => (
                                    <button key={w} className={`pill ${weight === w ? 'active' : ''}`} onClick={() => setWeight(w)}>{w}</button>
                                ))}
                            </div>
                        </div>

                        <div className="option-group">
                            <label>Cut Type</label>
                            <div className="option-pills">
                                {CUT_TYPES.map(c => (
                                    <button key={c} className={`pill ${cutType === c ? 'active' : ''}`} onClick={() => setCutType(c)}>{c}</button>
                                ))}
                            </div>
                        </div>

                        <div className="option-group">
                            <label>Fat Preference</label>
                            <div className="option-pills">
                                {FAT_PREFS.map(f => (
                                    <button key={f} className={`pill ${fatPreference === f ? 'active' : ''}`} onClick={() => setFatPreference(f)}>{f}</button>
                                ))}
                            </div>
                        </div>

                        <div className="option-group">
                            <label>Bone Preference</label>
                            <div className="option-pills">
                                {BONE_PREFS.map(b => (
                                    <button key={b} className={`pill ${bonePreference === b ? 'active' : ''}`} onClick={() => setBonePreference(b)}>{b}</button>
                                ))}
                            </div>
                        </div>

                        <div className="option-group">
                            <label>Packing Style</label>
                            <div className="option-pills">
                                {PACKING_STYLES.map(p => (
                                    <button key={p} className={`pill ${packingStyle === p ? 'active' : ''}`} onClick={() => setPackingStyle(p)}>{p}</button>
                                ))}
                            </div>
                        </div>

                        {isMince && (
                            <>
                                <div className="option-group">
                                    <label>Texture</label>
                                    <div className="option-pills">
                                        {TEXTURES.map(t => (
                                            <button key={t} className={`pill ${texture === t ? 'active' : ''}`} onClick={() => setTexture(t)}>{t}</button>
                                        ))}
                                    </div>
                                </div>
                                <div className="option-group">
                                    <label>Grind</label>
                                    <div className="option-pills">
                                        {GRINDS.map(g => (
                                            <button key={g} className={`pill ${grind === g ? 'active' : ''}`} onClick={() => setGrind(g)}>{g}</button>
                                        ))}
                                    </div>
                                </div>
                                <div className="option-group">
                                    <label>Fat Level</label>
                                    <div className="option-pills">
                                        {FAT_LEVELS.map(f => (
                                            <button key={f} className={`pill ${fatLevel === f ? 'active' : ''}`} onClick={() => setFatLevel(f)}>{f}</button>
                                        ))}
                                    </div>
                                </div>
                            </>
                        )}

                        <div className="option-group">
                            <label>Special Notes <span className="char-count">({specialNotes.length}/150)</span></label>
                            <textarea
                                value={specialNotes}
                                onChange={e => setSpecialNotes(e.target.value.slice(0, 150))}
                                placeholder="Any special requests..."
                                maxLength={150}
                            />
                        </div>
                    </div>

                    <div className="order-bar">
                        <div className="quantity-control">
                            <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                            <span>{quantity}</span>
                            <button onClick={() => setQuantity(quantity + 1)}>+</button>
                        </div>
                        <button className="lime-btn add-to-cart-btn" onClick={handleAddToCart}>
                            ADD TO CART — £{totalPrice.toFixed(2)}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductDetailPage;
