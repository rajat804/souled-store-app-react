import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CartRemoveButton from '../components/CartRemoveButton';

export default function CartPage() {
    const navigate = useNavigate();
    const [cartItems, setCartItems] = useState([]);
    useEffect(() => {
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));
        if (!currentUser) {
            alert("Please login to view your cart.");
            navigate("/login");
            return;
        }
        const cartKey = `cart_${currentUser.userid}`;
        const storedcart = JSON.parse(localStorage.getItem(cartKey)) || [];
        setCartItems(storedcart);
    }, [navigate])

    if (cartItems.length === 0) {
        return <h2 className="text-center mt-5">Your cart is empty</h2>;
    }

    return (
        <div className="container mt-4">
            <h2 className="mb-4">Your Shopping Cart</h2>
            {cartItems.map((item) => (
                <div key={item.id + item.size} className="card mb-3">
                    <div className="card-body d-flex align-items-center justify-content-between">
                        <div className="d-flex align-items-center">
                            <img src={item.image} alt={item.name} width="80" className="me-3" />
                            <div>
                                <h5 className="mb-1">{item.name}</h5>
                                <p className="mb-0">Size: {item.size}</p>
                                <p className="mb-0">Price: ₹{item.finalPrice}</p>
                            </div>
                        </div>
                        <div>
                            <Link to={`/product-details/${item.id}`} className='btn btn-primary me-2'>View</Link>
                            <CartRemoveButton itemId={item.id} itemSize={item.size} onRemove={(updatedCart) => setCartItems(updatedCart)} />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}
