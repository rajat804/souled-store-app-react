// src/components/Navbar.jsx
import { useState } from 'react';
import { NavLink, useNavigate, Link } from 'react-router-dom';
import '../styles/navbar.css';

export default function Navbar() {
    const [query, setQuery] = useState('');
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const navigate = useNavigate();

    const onhandleLogout = () => {
        localStorage.removeItem("currentUser");
        navigate('/login');
    };

    const onhandleSearch = (e) => {
        e.preventDefault();
        if (query.trim() !== '') {
            navigate(`/search?q=${encodeURIComponent(query)}`);
            setQuery('');
        }
    };

    return (
        <>
            <div className="top-bar">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-6 top-contact">
                            <i className="fas fa-phone-alt"></i> Call us: +91 98908 12345
                        </div>
                        <div className="col-md-6 text-md-end social-icons">
                            <Link to="https://www.facebook.com" target="_blank"><i className="fab fa-facebook-f"></i></Link>
                            <Link to="https://www.twitter.com" target="_blank"><i className="fab fa-twitter"></i></Link>
                            <Link to="https://www.intsgram.com" target="_blank"><i className="fab fa-instagram"></i></Link>
                            <Link to="https://www.pinterest.com" target="_blank"><i className="fab fa-pinterest"></i></Link>
                        </div>
                    </div>
                </div>
            </div>
            <header className="main-header">
                <div className="container">
                    <div className="row align-items-center">
                        {/* Logo */}
                        <div className="col-lg-2 col-md-3 col-6">
                            <NavLink to="/" className="logo text-decoration-none">
                                <span className="the">The</span>
                                <span className="souled">Souled</span>
                                <span className="store">Store</span>
                            </NavLink>
                        </div>

                        {/* Navigation */}
                        <div className="col-lg-8 d-none d-lg-block">
                            <nav className="d-flex justify-content-center">
                                <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>HOME</NavLink>
                                <NavLink to="/fashioncategory/Sneakers" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>SNEAKERS</NavLink>
                                <NavLink to="/about-us" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>ABOUT US</NavLink>
                                <NavLink to="/contact" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>CONTACT</NavLink>
                                <NavLink to="/faq" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>FAQs</NavLink>
                            </nav>
                        </div>

                        <div className="col-lg-2 col-md-9 col-6 text-end">
                            <div className="d-flex align-items-center justify-content-end">
                                <div className="action-icons">
                                    {currentUser ? (
                                        <button onClick={onhandleLogout} className="border-0 bg-transparent action-icon" title="logout">
                                            <i className="fa-solid fa-power-off text-danger"></i>
                                        </button>
                                    ) : null}
                                    <NavLink to="/wishlist" className="action-icon">
                                        <i className="far fa-heart" title="wishlist"></i>
                                    </NavLink>
                                    <NavLink to="/cartpage" className="action-icon position-relative">
                                        <i className="fas fa-shopping-bag" title="cart page"></i>
                                    </NavLink>
                                </div>
                                <button className="navbar-toggler d-lg-none ms-3" type="button" data-bs-toggle="collapse" data-bs-target="#mobileMenu">
                                    <i className="fas fa-bars"></i>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-12">
                            <div className="search-container">
                                <form onSubmit={onhandleSearch}>
                                    <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} className="form-control search-input" placeholder="What are you looking for?" />
                                    <button type="submit" className="btn search-btn">Search</button>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* Mobile Menu */}
                    <div className="collapse mt-3" id="mobileMenu">
                        <nav className="d-flex flex-column">
                            <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>HOME</NavLink>
                            <NavLink to="/fashioncategory/Sneakers" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>SNEAKERS</NavLink>
                            <NavLink to="/about-us" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>ABOUT US</NavLink>
                            <NavLink to="/contact" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>CONTACT</NavLink>
                            <NavLink to="/faq" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>FAQs</NavLink>
                        </nav>
                    </div>
                </div>
            </header>
        </>
    );
}
