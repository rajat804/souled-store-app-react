import React from 'react'
import { useNavigate } from 'react-router-dom';

export default function BuyNowButton({ product , selectedSize}) {
    const navigate = useNavigate();
    const onhandleBuyNow = () => {
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));

        if (!selectedSize) {
            alert("Please select a size");
            return;
        }

        // 1. Login check
        if (!currentUser) {
            alert("Please login to continue");
            navigate("/login");
            return;
        }

        // 2. Address check
        const userAddressKey = `address_${currentUser.userid}`;
        const savedAddress = JSON.parse(localStorage.getItem(userAddressKey));

        // 3. Save product with size
        const productWithSize = { ...product, selectedSize };
        localStorage.setItem("buyNowProduct", JSON.stringify(productWithSize));

        if (!savedAddress) {
            alert("Please add your shipping address");
            navigate("/add-address");
            return;
        }

        // 4. Go to checkout
        navigate("/checkout");
    }


    return (
        <button className="btn details_buy-now" onClick={onhandleBuyNow}>Buy Now</button>
    )
}
