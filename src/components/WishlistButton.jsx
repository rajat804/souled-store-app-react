import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function WishlistButton({ product }) {
    const navigate = useNavigate();
    const [isWishlisted, setIsWishlisted] = useState(false);

    useEffect(() => {
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));
        if (!currentUser) {
            setIsWishlisted(false);
            return;
        }

        const wishlistKey = `wishlist_${currentUser.userid}`;
        const existingWishlist = JSON.parse(localStorage.getItem(wishlistKey)) || [];
        const alreadyWishlist = existingWishlist.some(item => item.id === product.id);
        setIsWishlisted(alreadyWishlist);
    }, [product]);

    const handleWishlist = () => {
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));
        if (!currentUser) {
            alert("Please login to add to wishlist");
            navigate("/login");
            return;
        }

        const wishlistKey = `wishlist_${currentUser.userid}`;
        const existingWishlist = JSON.parse(localStorage.getItem(wishlistKey)) || [];

        if (isWishlisted) {
            // Remove from wishlist
            const updatedWishlist = existingWishlist.filter(item => item.id !== product.id);
            localStorage.setItem(wishlistKey, JSON.stringify(updatedWishlist));
            setIsWishlisted(false);
            alert("Product removed from wishlist");
        } else {
            // Add to wishlist
            const updatedWishlist = [...existingWishlist, product];
            localStorage.setItem(wishlistKey, JSON.stringify(updatedWishlist));
            setIsWishlisted(true);
            alert("Product added to wishlist");
        }
    };

    return (
        <div
            onClick={handleWishlist}
            className="action-btn wishlist-btn cursor-pointer text-decoration-none"
            title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
        >
            <i
                className={`${isWishlisted ? "fas" : "far"} fa-heart cursor-pointer`}
                style={{ color: isWishlisted ? "red" : "inherit" }}
            ></i>
        </div>
    );
}
