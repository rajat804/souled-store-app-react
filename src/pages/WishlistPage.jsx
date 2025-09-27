import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function WishlistPage() {
    const navigate = useNavigate();
    const [wishlist, setWishlist] = useState([]);

    useEffect(() => {
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));
        if (!currentUser) {
            alert("Please login to view wishlist");
            navigate("/login");
            return;
        }

        const wishlistKey = `wishlist_${currentUser.userid}`;
        const storedWishlist = JSON.parse(localStorage.getItem(wishlistKey)) || [];
        setWishlist(storedWishlist);
    }, [navigate]);

    // Wishlist se product remove karne ka handler
    const handleRemove = (productId) => {
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));
        const wishlistKey = `wishlist_${currentUser.userid}`;
        const updatedWishlist = wishlist.filter(item => item.id !== productId);
        setWishlist(updatedWishlist);
        localStorage.setItem(wishlistKey, JSON.stringify(updatedWishlist));
    };

    return (
        <div className="container wishlist-page p-4">
            <h2 className="text-2xl font-bold mb-4">My Wishlist</h2>

            {wishlist.length === 0 ? (
                <p>Your wishlist is empty.</p>
            ) : (
                <div className=" gap-4">
                    {wishlist.map(product => (
                        <div key={product.id} className="cart border border-1 shadow-sm bg-white p-3 rounded rounded-2">
                            <div className="card-body d-flex align-items-center justify-content-between">
                                <div className="d-flex align-items-center">
                                    <img src={product.image} alt={product.name} width="80" className="me-3" />
                                    <div>
                                        <h5 className="mb-1">{product.name}</h5>
                                        <p className="mb-0">Price: ₹{product.finalPrice}</p>
                                    </div>
                                </div>
                                <div>
                                    <Link to={`/product-details/${product.id}`} className='btn btn-primary me-2'>View</Link>
                                {/* Remove Button */}
                                <button
                                    onClick={() => handleRemove(product.id)}
                                    className="btn btn-danger"
                                >
                                    Remove
                                </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
