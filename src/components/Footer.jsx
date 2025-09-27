import React from "react";
import '../styles/navbar.css';
import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <>
            <footer className="bg-dark text-white py-5 mt-5">
                <div className="container">
                    <div className="row">
                        <div className="col-md-4 mb-4">
                            <h3 className="logo mb-3">
                                <span className="the">The</span>
                                <span className="souled">Souled</span>
                                <span className="store text-white">Store</span>
                            </h3>
                            <p>Premium fashion destination offering the latest trends in clothing, footwear, and accessories for men and women.</p>
                            <div className="social-icons mt-3">
                                <Link to="https://www.facebook.com" target="_blank"><i className="fab fa-facebook-f"></i></Link>
                                <Link to="https://www.twitter.com" target="_blank"><i className="fab fa-twitter"></i></Link>
                                <Link to="https://www.intsgram.com" target="_blank"><i className="fab fa-instagram"></i></Link>
                                <Link to="https://www.pinterest.com" target="_blank"><i className="fab fa-pinterest"></i></Link>
                            </div>
                        </div>
                        <div className="col-md-2 mb-4">
                            <h5>Quick Links</h5>
                            <ul className="list-unstyled">
                                <li className="mb-2"><Link to={"/"} className="text-white text-decoration-none">Home</Link></li>
                                <li className="mb-2"><Link to={"/"} className="text-white text-decoration-none">Shop</Link></li>
                                <li className="mb-2"><Link to={"/about-us"} className="text-white text-decoration-none">About Us</Link></li>
                                <li className="mb-2"><Link to={"/contact"} className="text-white text-decoration-none">Contact</Link></li>
                                <li className="mb-2"><Link to={"/faq"} className="text-white text-decoration-none">FAQs</Link></li>
                            </ul>
                        </div>
                        <div className="col-md-3 mb-4">
                            <h5>Categories</h5>
                            <ul className="list-unstyled">
                                <li className="mb-2"><Link to={"/"} className="text-white text-decoration-none">Men's Clothing</Link></li>
                                <li className="mb-2"><Link to={"/fashioncategory/Sneakers"} className="text-white text-decoration-none">Sneakers</Link></li>
                                <li className="mb-2"><Link to={"/"} className="text-white text-decoration-none">Accessories</Link></li>
                                <li className="mb-2"><Link to={"/"} className="text-white text-decoration-none">New Arrivals</Link></li>
                            </ul>
                        </div>
                        <div className="col-md-3 mb-4">
                            <h5>Contact Us</h5>
                            <ul className="list-unstyled">
                                <li className="mb-2"><i className="fas fa-map-marker-alt me-2"></i> 123 Fashion Street, Mumbai</li>
                                <li className="mb-2"><i className="fas fa-phone-alt me-2"></i> +91 98908 12345</li>
                                <li className="mb-2"><i className="fas fa-envelope me-2"></i> info@thesouledstore.com</li>
                            </ul>
                        </div>
                    </div>
                    <div className="text-center pt-4 border-top border-secondary">
                        <p>&copy; 2025 The Souled Store. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </>
    )
}