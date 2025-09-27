// src/pages/Home.jsx
import { Link } from "react-router-dom";
import Hometopswiper from "../components/HomeTopSwiper";
import '../styles/navbar.css';
import '../styles/but_more.css';
import '../styles/fashionCategories.css';
import oversizeTshirt from '../assets/oversize_T-shirt.jpg'
import allBottoms from '../assets/all_bottom.jpg';
import backpacks from '../assets/backpack.jpg';
import perfumes from '../assets/perfumes.jpg';
import polos from '../assets/polos.jpg';
import shorts from '../assets/shorts.jpg';
import socks from '../assets/socks.jpg';
import tshirts from '../assets/tshirts.jpg';
import slideAndClogs from '../assets/slides_and_clogs.jpg';

export default function Home() {
    return (
        <>
            <Hometopswiper />

            {/* Fashion Categories */}
            <div className="fashion mt-4">
                <h1>Fashion Categories</h1>
                <p className="subtitle">Explore our premium collection of fashion items. Hover over any category to see the shop link.</p>
            </div>
            <div className="categories-grid ">
                {/* <!-- Category 1 --> */}
                <div className="category-card">
                    <img src={oversizeTshirt} alt="Oversized T-Shirts" className="category-image" />
                    <div className="category-overlay">
                        <h3 className="category-name">Oversized T-Shirts</h3>
                        <Link to="/fashioncategory/OversizeTshirt" className="shop-link">Shop Now <i className="fas fa-arrow-right"></i></Link>
                    </div>
                </div>

                {/* <!-- Category 2 --> */}
                <div className="category-card">
                    <img src={allBottoms} alt="All Bottoms" className="category-image" />
                    <div className="category-overlay">
                        <h3 className="category-name">All Bottoms</h3>
                        <Link to="/fashioncategory/AllBottoms" className="shop-link">Shop Now <i className="fas fa-arrow-right"></i></Link>
                    </div>
                </div>

                {/* <!-- Category 3 --> */}
                <div className="category-card">
                    <img src={tshirts} alt="Shirts" className="category-image" />
                    <div className="category-overlay">
                        <h3 className="category-name">Shirts</h3>
                        <Link to="/fashioncategory/Shirts" className="shop-link">Shop Now <i className="fas fa-arrow-right"></i></Link>
                    </div>
                </div>

                {/* <!-- Category 4 --> */}
                <div className="category-card">
                    <img src={polos} alt="Polos" className="category-image" />
                    <div className="category-overlay">
                        <h3 className="category-name">Polos</h3>
                        <Link to="/fashioncategory/Polos" className="shop-link">Shop Now <i className="fas fa-arrow-right"></i></Link>
                    </div>
                </div>

                {/* <!-- Category 5 --> */}
                <div className="category-card">
                    <img src={shorts} alt="Shorts" className="category-image" />
                    <div className="category-overlay">
                        <h3 className="category-name">Shorts</h3>
                        <Link to="/fashioncategory/Shorts" className="shop-link">Shop Now <i className="fas fa-arrow-right"></i></Link>
                    </div>
                </div>

                {/* <!-- Category 6 --> */}
                <div className="category-card">
                    <img src="https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Sneakers" className="category-image" />
                    <div className="category-overlay">
                        <h3 className="category-name">Sneakers</h3>
                        <Link to="/fashioncategory/Sneakers" className="shop-link">Shop Now <i className="fas fa-arrow-right"></i></Link>
                    </div>
                </div>

                {/* <!-- Category 7 --> */}
                <div className="category-card">
                    <img src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Boxers" className="category-image" />
                    <div className="category-overlay">
                        <h3 className="category-name">Boxers</h3>
                        <Link to="/fashioncategory/Boxers" className="shop-link">Shop Now <i className="fas fa-arrow-right"></i></Link>
                    </div>
                </div>

                {/* <!-- Category 8 --> */}
                <div className="category-card">
                    <img src={backpacks} alt="Backpacks" className="category-image" />
                    <div className="category-overlay">
                        <h3 className="category-name">Backpacks</h3>
                        <Link to="/fashioncategory/Backpacks" className="shop-link">Shop Now <i className="fas fa-arrow-right"></i></Link>
                    </div>
                </div>

                {/* <!-- Category 9 --> */}
                <div className="category-card">
                    <img src={perfumes} alt="Perfumes" className="category-image" />
                    <div className="category-overlay">
                        <h3 className="category-name">Perfumes</h3>
                        <Link to="/fashioncategory/Perfumes" className="shop-link">Shop Now <i className="fas fa-arrow-right"></i></Link>
                    </div>
                </div>

                {/* <!-- Category 10 --> */}
                <div className="category-card">
                    <img src={socks} alt="Socks" className="category-image" />
                    <div className="category-overlay">
                        <h3 className="category-name">Socks</h3>
                        <Link to="/fashioncategory/Socks" className="shop-link">Shop Now <i className="fas fa-arrow-right"></i></Link>
                    </div>
                </div>

                {/* <!-- Category 11 --> */}
                <div className="category-card">
                    <img src={slideAndClogs} alt="Slides and Clogs" className="category-image" />
                    <div className="category-overlay">
                        <h3 className="category-name">Slides & Clogs</h3>
                        <Link to="/fashioncategory/SlidesAndClogs" className="shop-link">Shop Now <i className="fas fa-arrow-right"></i></Link>
                    </div>
                </div>

                {/* <!-- Category 12 --> */}
                <div className="category-card">
                    <img src="https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Jacket and More" className="category-image" />
                    <div className="category-overlay">
                        <h3 className="category-name">Jacket </h3>
                        <Link to="/fashioncategory/Jackets" className="shop-link">Shop Now <i className="fas fa-arrow-right"></i></Link>
                    </div>
                </div>
            </div>

            <section className="container mt-4">
                <div className="hero-section">
                    <div className="hero-content">
                        <h1>Express Your Style</h1>
                        <p>Discover the latest trends in fashion with our exclusive collection</p>
                        <Link to="/fashioncategory/Sneakers" className="btn btn-primary">Shop Now</Link>
                    </div>
                </div>
            </section>
        </>
    )
}