import React from "react";
import "../styles/swiper.css";
import banner_1 from "../assets/banner_1.webp";
import banner_2 from "../assets/banner_2.webp";
import banner_3 from "../assets/banner_3.webp";
import banner_4 from "../assets/banner_4.webp";

export default function Hometopswiper() {
    return (
        <>
            <main>
                <div
                    id="demo"
                    className="carousel slide"
                    data-bs-ride="carousel"
                >
                    {/* <!-- Indicators/dots --> */}
                    <div className="carousel-indicators">
                        <button type="button" data-bs-target="#demo" data-bs-slide-to="0" className="active bg-danger   "
                            style={{ padding: "10px 1px", width: "20px", height: "1px" }} ></button>
                        <button type="button" data-bs-target="#demo" data-bs-slide-to="1"
                            style={{
                                padding: "10px 1px",
                                width: "20px",
                                height: "1px",
                                backgroundColor: "rgb(243, 139, 4)",
                            }}
                        ></button>

                        <button
                            type="button"
                            data-bs-target="#demo"
                            data-bs-slide-to="2"
                            style={{
                                padding: "10px 1px",
                                width: "20px",
                                height: "1px",
                                backgroundColor: "rgb(255, 196, 0)",
                            }}
                        ></button>

                        <button
                            type="button"
                            data-bs-target="#demo"
                            data-bs-slide-to="3"
                            style={{
                                padding: "10px 1px",
                                width: "20px",
                                height: "1px",
                                backgroundColor: "rgb(98, 255, 0)",
                            }}
                        ></button>


                    </div>

                    {/* <!-- The slideshow/carousel --> */}
                    <div className="carousel-inner h-100">
                        <div className="carousel-item active">
                            <img
                                src={banner_1}
                                alt="banner one"
                                className="d-block w-100 img-fluid"
                            />
                        </div>
                        <div className="carousel-item">
                            <img
                                src={banner_2}
                                alt="banner two"
                                className="d-block w-100 img-fluid"
                            />
                        </div>
                        <div className="carousel-item ">
                            <img
                                src={banner_3}
                                alt="banner three"
                                className="d-block w-100 img-fluid"
                            />
                        </div>
                        <div className="carousel-item">
                            <img
                                src={banner_4}
                                alt="banner four"
                                className="d-block w-100 img-fluid"
                            />
                        </div>
                    </div>

                    {/* <!-- Left and right controls/icons --> */}
                    <button
                        className="carousel-control-prev"
                        type="button"
                        data-bs-target="#demo"
                        data-bs-slide="prev"
                    >
                        <span className="carousel-control-prev-icon"></span>
                    </button>
                    <button
                        className="carousel-control-next"
                        type="button"
                        data-bs-target="#demo"
                        data-bs-slide="next"
                    >
                        <span className="carousel-control-next-icon"></span>
                    </button>
                </div>
            </main>
        </>
    );
}
