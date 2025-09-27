import React from 'react'

export default function CartRemoveButton({ itemId, itemSize, onRemove }) {
    const handleRemove = () => {
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));
        if (!currentUser) {
            alert("Please log in to remove items from the cart.");
            return;
        }

        const cartKey = `cart_${currentUser.userid}`;
        const existingCart = JSON.parse(localStorage.getItem(cartKey)) || [];

        // Remove matching item by id and size.
        const updatedCart = existingCart.filter(
            item => !(item.id === itemId && item.size === itemSize)
        );

        localStorage.setItem(cartKey, JSON.stringify(updatedCart));

        // // Trigger refresh on parent
        if (onRemove) {
            onRemove(updatedCart);
        }
    }


    return (
        <button className="btn btn-danger" onClick={handleRemove}>Remove</button>
    )
}
