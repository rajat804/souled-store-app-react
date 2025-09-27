import React from 'react'
import { useNavigate } from 'react-router-dom'
export default function AddToCartButton({ product, selectedSize }) {
  const navigate = useNavigate();
  const onhandleAddToCart = () => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
      alert("Please login to add products to cart.");
      navigate('/login');
      return;
    }

    if (!selectedSize) {
      alert("Please select a size before adding to cart.");
      return;
    }

    const cartKey = `cart_${currentUser.userid}`;
    const existingCart = JSON.parse(localStorage.getItem(cartKey)) || [];
    // console.log(existingCart);
    const alredyCart = existingCart.find(item => item.id === product.id && item.sizes === selectedSize);
    if (alredyCart) {
      alert("This product with selected size is already in your cart.")
      return;
    }
    const updatedCart = [...existingCart, {
      ...product,
      size: selectedSize,
      addedAt: new Date().toISOString()
    }];
    localStorage.setItem(cartKey, JSON.stringify(updatedCart));
    alert("Product added to cart!");
    // check this console.log 👇 add to cart data
    // const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    // const cartKey = `cart_${currentUser.userid}`;
    // const cartItems = JSON.parse(localStorage.getItem(cartKey));
    // console.log(cartItems);
  }
  return (
    <button className="add-to-cart btn" onClick={onhandleAddToCart}>Add to Cart</button>
  )
}
