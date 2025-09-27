import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../styles/productDetails.css";
import AddToCartButton from "../components/AddToCartButton";
import BuyNowButton from "../components/BuyNowButton";

const jsonFiles = [
  "/db/OversizeTshirt.json",
  "/db/Shirts.json",
  "/db/Shorts.json",
  "/db/AllBottoms.json",
  "/db/Polos.json",
  "/db/Sneakers.json",
];

export default function ProductDetails({ productss }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [selectedSize, setSelectSize] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch product from JSON files
  useEffect(() => {
    let found = false;

    const fetchProduct = async () => {
      for (const file of jsonFiles) {
        try {
          const res = await fetch(file);
          const data = await res.json();

          const foundProduct = data.find(
            (item) => item.id.toString() === id.toString()
          );
          if (foundProduct) {
            setProduct(foundProduct);
            setMainImage(foundProduct.image); // ✅ set main image here
            found = true;
            break;
          }
        } catch (err) {
          console.error(`Error loading ${file}`, err);
        }
      }

      if (!found) {
        setError("Product not found.");
      }

      setLoading(false);
    };

    fetchProduct();
  }, [id]);

  if (loading) return <p>Loading product...</p>;
  if (error) return <p>{error}</p>;
  if (!product) return null;

  const allImages = [
    product.image,
    product.image_two,
    product.image_three,
    product.image_four,
  ].filter(Boolean);

  return (
    <div className="container my-5">
      <div className="row g-4 align-items-start">
        {/* Image Section */}
        <div className="col-md-6 text-center">
          <div
            className="product_details_image_main border border-dark "
            style={{
              height: "400px",
              width: "500px",
              margin: "0 auto",
            }}
          >
            <img
              src={mainImage}
              alt={product.name}
              className="w-100 h-100 object-fit-cover"
            />
          </div>

          <div className="my-3 d-flex justify-content-center gap-2">
            {allImages.map((img, idx) => (
              <div
                key={idx}
                className={`border ${mainImage === img ? "border-danger" : "border-primary"
                  }`}
                style={{
                  height: "100px",
                  width: "100px",
                  cursor: "pointer",
                  overflow: "hidden",
                }}
                onClick={() => setMainImage(img)}
              >
                <img
                  src={img}
                  alt={`thumb-${idx}`}
                  className="w-100 h-100 object-fit-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Details Section */}
        <div className="col-md-6">
          <h2 className="mb-2">{product.name}</h2>
          <p className="text-muted mb-1">Product ID: {product.id}</p>

          <div className=" details_product-price">
            <h4 className="me-3 details_current-price">
              ₹{product.finalPrice}
            </h4>
            <del className="details_original-price me-2">₹{product.price}</del>
            <span className="details_discount">{product.discount}% OFF</span>
          </div>

          {product.sizes && (
            <div className="mb-4">
              <strong>Select Size:</strong>
              <div className="d-flex flex-wrap gap-2 mt-2 details_sizes">
                {product.sizes.map((size) => (
                  <button key={size} className={`details_size-option btn btn-sm ${selectedSize === size ? "btn-dark" : "btn-outline-secondary"
                    }`} onClick={() => setSelectSize(size)}>
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="d-flex gap-3">
            <AddToCartButton product={product} selectedSize={selectedSize} />
            <BuyNowButton product={product} selectedSize={selectedSize}/>
          </div>
        </div>
      </div>
    </div>
  );
}
