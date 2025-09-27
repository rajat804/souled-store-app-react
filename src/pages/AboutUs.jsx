import React from 'react';
import "../styles/about-us.css";
import { Link } from 'react-router-dom';

export default function AboutUs() {
    return (
        <>
            <section className="about-hero text-center text-white d-flex align-items-center">
                <div className="container">
                    <h1 className="display-4 fw-bold">About The Souled Store</h1>
                    <p className="lead">We are passionate about bringing you the best fashion at affordable prices.</p>
                </div>
            </section>

            <section className="who-we-are py-5">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 mb-5 mb-lg-0">
                            <div className="img-container">
                                <img src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" className="img-fluid" alt="Our Store" />
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="content">
                                <h2>Who We Are</h2>
                                <p>Welcome to <span className="highlight">The Souled Store</span>, +91 98908 12345 one destination for trendy and affordable fashion. Founded in 2018, we've been on a mission to revolutionize the fashion industry by making high-quality, stylish clothing accessible to everyone.</p>
                                <p>Our team is dedicated to curating the latest fashion trends from around the world and ensuring that every product is delivered with care and love. We believe that fashion should be fun, expressive, and inclusive.</p>
                                <p>With over 50,000 satisfied customers and partnerships with ethical manufacturers, we're committed to sustainable fashion practices that respect both people and the planet.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mission-vision py-5">
                <div className="container">
                    <div className="section-title">
                        <h2>Our Mission & Vision</h2>
                    </div>
                    <div className="row">
                        <div className="col-md-6 mb-4">
                            <div className="mission-box">
                                <h4><i className="fas fa-bullseye"></i> Our Mission</h4>
                                <p>To deliver stylish, affordable, and sustainable fashion that empowers people to feel confident and unique. We strive to break down barriers in the fashion industry by offering inclusive sizing, transparent pricing, and ethical manufacturing practices.</p>
                            </div>
                        </div>
                        <div className="col-md-6 mb-4">
                            <div className="mission-box">
                                <h4><i className="fas fa-eye"></i> Our Vision</h4>
                                <p>To become a globally trusted brand that represents fashion with integrity, creativity, and inclusivity. We envision a world where everyone has access to quality fashion that expresses their individuality without compromising on ethics or the environment.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="values-section py-5">
                <div className="container">
                    <div className="section-title">
                        <h2>Our Core Values</h2>
                    </div>
                    <div className="row">
                        <div className="col-md-4 mb-4">
                            <div className="value-box">
                                <div className="value-icon">
                                    <i className="fas fa-heart"></i>
                                </div>
                                <h4>Passion for Fashion</h4>
                                <p>We live and breathe fashion, constantly seeking new trends and styles that inspire our customers.</p>
                            </div>
                        </div>
                        <div className="col-md-4 mb-4">
                            <div className="value-box">
                                <div className="value-icon">
                                    <i className="fas fa-hand-holding-heart"></i>
                                </div>
                                <h4>Customer First</h4>
                                <p>Your satisfaction is our priority. We go above and beyond to ensure you love every purchase.</p>
                            </div>
                        </div>
                        <div className="col-md-4 mb-4">
                            <div className="value-box">
                                <div className="value-icon">
                                    <i className="fas fa-leaf"></i>
                                </div>
                                <h4>Sustainability</h4>
                                <p>We're committed to eco-friendly practices and reducing our environmental footprint.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="team-section py-5">
                <div className="container">
                    <div className="section-title">
                        <h2>Meet Our Team</h2>
                    </div>
                    <div className="row">
                        <div className="col-md-4">
                            <div className="team-card">
                                <div className="team-img">
                                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Team Member" />
                                    <div className="team-social">
                                       <Link to="https://www.facebook.com" target="_blank"><i className="fab fa-facebook-f"></i></Link>
                                        <Link to="https://www.twitter.com" target="_blank"><i className="fab fa-twitter"></i></Link>
                                        <Link to="https://www.intsgram.com" target="_blank"><i className="fab fa-instagram"></i></Link>
                                        <Link to="https://www.linkedin.com"><i className="fab fa-linkedin"></i></Link>
                                    </div>
                                </div>
                                <div className="team-info">
                                    <h5>Rajat Rajput</h5>
                                    <p>Founder & CEO</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="team-card">
                                <div className="team-img">
                                    <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Team Member" />
                                    <div className="team-social">
                                       <Link to="https://www.facebook.com" target="_blank"><i className="fab fa-facebook-f"></i></Link>
                                        <Link to="https://www.twitter.com" target="_blank"><i className="fab fa-twitter"></i></Link>
                                        <Link to="https://www.intsgram.com" target="_blank"><i className="fab fa-instagram"></i></Link>
                                        <Link to="https://www.linkedin.com"><i className="fab fa-linkedin"></i></Link>
                                    </div>
                                </div>
                                <div className="team-info">
                                    <h5>Shivani Saxena</h5>
                                    <p>Head of Design</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="team-card">
                                <div className="team-img">
                                    <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Team Member" />
                                    <div className="team-social">
                                        <Link to="https://www.facebook.com" target="_blank"><i className="fab fa-facebook-f"></i></Link>
                                        <Link to="https://www.twitter.com" target="_blank"><i className="fab fa-twitter"></i></Link>
                                        <Link to="https://www.intsgram.com" target="_blank"><i className="fab fa-instagram"></i></Link>
                                        <Link to="https://www.linkedin.com"><i className="fab fa-linkedin"></i></Link>
                                    </div>
                                </div>
                                <div className="team-info">
                                    <h5>Arjun Singh</h5>
                                    <p>Marketing Lead</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}
