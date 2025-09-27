import React, { useEffect, useState } from 'react';
import "../styles/checkout.css";

export default function Checkout() {
    const [product, setProduct] = useState(null);
    const [address, setAddress] = useState("");

    useEffect(() => {
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));
        const userAddressKey = `address_${currentUser.userid}`;
        setAddress(JSON.parse(localStorage.getItem(userAddressKey)) || "");
        setProduct(JSON.parse(localStorage.getItem("buyNowProduct")));
    }, []);

    if (!product) return <h2>No product found for checkout</h2>;

    // ✅ Price calculations
    const discountAmount = (product.price * product.discount) / 100;
    const totalPrice = product.price - discountAmount;

    return (
        <div className="checkout-container">

            <h2 className="mb-4 text-center">Checkout</h2>

            {/* Product Card */}
            <div className="card mb-4 shadow-sm p-3">
                <div className="d-flex align-items-center">
                    <img src={product.image} className="checkout-product-img me-3" alt={product.name} />
                    <div>
                        <h5 className="mb-1">{product.name}</h5>
                        <p className="mb-1 text-muted">Size: {product.size || "M"}</p>
                        <h6 className="mb-0">₹ {product.price}</h6>
                    </div>
                </div>
            </div>

            {/* Order Summary */}
            <div className="card mb-4 shadow-sm p-3">
                <div className="checkout-summary-title mb-3">Order Summary</div>
                <div className="d-flex justify-content-between border-bottom py-2">
                    <span>Price</span>
                    <span>₹ {product.price}</span>
                </div>
                <div className="d-flex justify-content-between border-bottom py-2 text-success">
                    <span>Discount ({product.discount}%)</span>
                    <span>- ₹ {discountAmount.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between border-bottom py-2">
                    <span>Shipping</span>
                    <span>Free</span>
                </div>
                <div className="d-flex justify-content-between py-2 total-price fw-bold">
                    <span>Total</span>
                    <span>₹ {totalPrice.toFixed(2)}</span>
                </div>
            </div>

            {/* Shipping Address */}
            <div className="card mb-4 shadow-sm p-3">
                <div className="checkout-summary-title mb-3">Shipping Address</div>
                <p className="mb-0">{address}</p>
            </div>

            <button className="btn btn-success w-100 btn-payment">Proceed to Payment</button>
        </div>
    );
}
