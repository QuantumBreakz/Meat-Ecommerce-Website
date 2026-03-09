import React from 'react';
import './OrderInvoice.css';

const OrderInvoice = ({ order }) => {
    if (!order) return null;

    const subtotal = order.items?.reduce((acc, curr) => acc + (Number(curr.priceAtTime) * curr.quantity), 0) || 0;
    const delivery = order.deliveryCharge || 0;
    const total = Number(order.totalAmount) || 0;

    return (
        <div className="print-only-invoice">
            <div className="invoice-header">
                <div>
                    <h1 className="invoice-logo">TEZA</h1>
                    <p className="invoice-subtitle">Premium Independent Butchers</p>
                </div>
                <div className="invoice-meta">
                    <h2>INVOICE</h2>
                    <p><strong>Order #:</strong> {order.id?.split('-')[0].toUpperCase()}</p>
                    <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
                    <p><strong>Status:</strong> {order.status}</p>
                </div>
            </div>

            <div className="invoice-addresses">
                <div className="invoice-box">
                    <h3>Billed To:</h3>
                    <p>{order.customer?.email || 'Guest Customer'}</p>
                    <p>{order.customer?.phone || ''}</p>
                </div>
                <div className="invoice-box">
                    <h3>Shipped To:</h3>
                    <p>{order.address || 'Pickup'}</p>
                </div>
            </div>

            <table className="invoice-table">
                <thead>
                    <tr>
                        <th>Item Description</th>
                        <th>Options (Cut/Fat/Bone)</th>
                        <th>Qty</th>
                        <th>Unit Price</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    {order.items?.map(it => (
                        <tr key={it.id}>
                            <td><strong>{it.product?.name || 'Unknown Item'}</strong><br />ID: {it.product?.id?.split('-')[0]}</td>
                            <td className="invoice-options">
                                {it.cut && <span>Cut: {it.cut}</span>}
                                {it.texture && <span>Texture: {it.texture}</span>}
                                {it.boneState && <span>Bone: {it.boneState}</span>}
                                {it.packaging && <span>Pack: {it.packaging}</span>}
                            </td>
                            <td>{it.quantity}</td>
                            <td>£{Number(it.priceAtTime).toFixed(2)}</td>
                            <td>£{(Number(it.priceAtTime) * it.quantity).toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="invoice-summary">
                <div className="invoice-notes">
                    <h4>Customer Notes:</h4>
                    <p>{order.notes || 'None provided.'}</p>
                </div>
                <div className="invoice-totals">
                    <div className="totals-row">
                        <span>Subtotal:</span>
                        <span>£{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="totals-row">
                        <span>Delivery:</span>
                        <span>£{delivery.toFixed(2)}</span>
                    </div>
                    <div className="totals-row grand-total">
                        <span>Total Paid:</span>
                        <span>£{total.toFixed(2)}</span>
                    </div>
                </div>
            </div>

            <div className="invoice-footer">
                <p>Thank you for choosing TEZA. For support, contact support@teza.com</p>
            </div>
        </div>
    );
};

export default OrderInvoice;
