import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddAddress() {
    const navigate = useNavigate();
    const [address, setAddress] = useState("");

    const handleSave = () => {
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));
        if (!currentUser) {
            alert("Please login first.");
            navigate("/login");
            return;
        }

        const userAddressKey = `address_${currentUser.userid}`;
        localStorage.setItem(userAddressKey, JSON.stringify(address));

        alert("Address saved successfully!");

        // Check agar Buy Now product already hai to direct checkout
        const buyNowProduct = localStorage.getItem("buyNowProduct");
        if (buyNowProduct) {
            navigate("/checkout");
        } else {
            navigate("/"); // ya cart page
        }

    }


    return (
        <div className='container my-3'>
            <h2 className='my-3'>Add Shipping Address</h2>
            <textarea className="form-control mb-3"
                value={address}
                onChange={(e) => setAddress(e.target.value)} rows={5}
                placeholder="Enter your complete address including street, city, state, and zip code, Landmark, Phone number"
            />
            <button className='btn btn-success' onClick={handleSave}>Save Address</button>
        </div>
    )
}
