import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import '../styles/productlist.css';
import AddToCartButton from "../components/AddToCartButton";
import WishlistButton from "../components/WishlistButton";
export default function ProductList({ productss }) {
    const { categoryName } = useParams();
    const [products, setProducts] = useState([]);
    const [selectedSize, setSelectSize] = useState({});

    useEffect(() => {
        fetch(`/db/${categoryName}.json`)
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.error("Error loading products", err));
    }, [categoryName]);
    console.log("Category:", categoryName);
    // console.log("Products:", products);


    return (
        <div className="container mt-5">
            <h1>{categoryName.replace(/([A-Z])/g, ' $1').trim()}</h1>
            <div className="row">
                {
                    products.map(product => (
                        <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={product.id}>
                            <div className="product-card">
                                <div className="product-badge badge-hot">HOT</div>
                                <div className="product-image">
                                    <img src={product.image} alt={product.name} />
                                    <div className="product-overlay">
                                        <div className="product-actions">
                                            <WishlistButton product={product} />
                                            <Link to={`/product-details/${product.id}`} className="action-btn quickview-btn text-decoration-none" title="Quick View">
                                                <i className="far fa-eye"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="product-info">
                                    <div className="product-category">{categoryName}</div>
                                    <h3 className="product-title">{product.name}</h3>
                                    <div className="product-price">
                                        <span className="current-price">₹{product.finalPrice}</span>
                                        <span className="original-price">₹{product.price}</span>
                                        <span className="discount">{product.discount}% OFF</span>
                                    </div>
                                    <div className="sizes">
                                        {
                                            product.sizes.map((size, index) => (
                                                <button key={size} className={`size-option btn btn-sm ${selectedSize[product.id] === size ? "btn-dark" : "btn-outline-secondary"
                                                    }`} onClick={() => setSelectSize(prev => ({
                                                        ...prev,
                                                        [product.id]: size,
                                                    }))}
                                                >
                                                    {size}
                                                </button>
                                            ))
                                        }

                                    </div>
                                    <AddToCartButton
                                        product={product}
                                        selectedSize={selectedSize[product.id]}
                                    />
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    );

} 