import React, { useState, useEffect } from 'react';
import {Link, useLocation } from 'react-router-dom';

const jsonFiles = [
    "/db/OversizeTshirt.json",
    "/db/Shirts.json",
    "/db/Shorts.json",
    "/db/AllBottoms.json",
    "/db/Polos.json",
    "/db/Sneakers.json",
];

export default function SearchResults() {
    const location = useLocation();
    const [result, setResult] = useState([]);
    const query = new URLSearchParams(location.search).get("q")?.toLowerCase() || "";

    useEffect(() => {
        const featchAndFilter = async () => {
            let allProducts = [];

            for (const file of jsonFiles) {
                try {
                    const res = await fetch(file);
                    const data = await res.json();
                    allProducts = [...allProducts, ...data];
                } catch (error) {
                    console.error(`Error loading ${file}:`, error);
                }
            }
            const filtered = allProducts.filter(product =>
                product.name.toLowerCase().includes(query) ||
                product.category?.toLowerCase().includes(query)
            );

            setResult(filtered);
        };
        if (query) featchAndFilter();
    }, [query]);

    return (
        <div className="container mt-4">
            <h3>Search Results for: <strong>{query}</strong></h3>
            <div className="row">
                {
                    result.length > 0 ? result.map((product, index) => (
                        <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={index}>
                            <div className="product-card">
                                <div className="product-badge badge-hot">HOT</div>
                                <div className="product-image">
                                    <img src={product.image} alt={product.name} />
                                    <div className="product-overlay">
                                        <div className="product-actions">
                                            <a href="#" className="action-btn wishlist-btn text-decoration-none" title="Add to Wishlist">
                                                <i className="far fa-heart"></i>
                                            </a>
                                            <Link to={`/product-details/${product.id}`} className="action-btn quickview-btn text-decoration-none" title="Quick View">
                                                <i className="far fa-eye"></i>
                                            </Link>
                                            <a href="#" className="action-btn cart-btn text-decoration-none" title="Add to Cart">
                                                <i className="fas fa-shopping-cart"></i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                <div className="product-info">
                                    <div className="product-category">{product.category}</div>
                                    <h3 class="product-title">{product.name}</h3>
                                    <div className="product-price">
                                        <span className="current-price">₹{product.finalPrice}</span>
                                        <span className="original-price">₹{product.price}</span>
                                        <span className="discount">{product.discount}% OFF</span>
                                    </div>
                                    <div className="sizes">
                                        {
                                            product.sizes.map((size,index)=>(
                                               <div className={`size-option ${size === 'M' || size === 30 ? 'active' : ''}`} key={index}>{size}</div> 
                                            ))
                                        }
                                         
                                    </div>
                                    <a href="#" className="add-to-cart">Add to Cart</a>
                                </div>
                            </div>
                        </div>

                    )) : (
                        <p>No products found.</p>
                    )
                }
            </div>
        </div>
    )
}
