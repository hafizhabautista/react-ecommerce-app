import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import "./ProductDetail.css";

const ProductDetail = ({ addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
    });

    toast.success(`${product.title} added to cart!`);
  };

  const handleBuyNow = () => {
    navigate("/checkout", {
      state: {
        cart: [
          {
            id: product.id,
            title: product.title,
            price: product.price,
            thumbnail: product.thumbnail,
            qty: 1,
          },
        ],
        total: product.price,
      },
    });
  };

  if (loading) {
    return (
      <div className="product-detail-loading">
        <div className="loading-spinner"></div>
        <p>Loading product details...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-detail-error">
        <h2>Product Not Found</h2>
        <p>Sorry, we couldn't find the product you're looking for.</p>
        <button onClick={() => navigate("/")} className="back-to-home-btn">
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="product-detail-container">
      <button onClick={() => navigate(-1)} className="back-button">
        &larr; Back
      </button>

      <div className="product-detail-content">
        <div className="product-detail-gallery">
          <div className="main-image">
            <img
              src={
                product.images && product.images.length > 0
                  ? product.images[selectedImage]
                  : product.thumbnail
              }
              alt={product.title}
            />
          </div>
          {product.images && product.images.length > 1 && (
            <div className="thumbnail-gallery">
              {product.images.map((image, index) => (
                <div
                  key={index}
                  className={`thumbnail ${
                    selectedImage === index ? "active" : ""
                  }`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img src={image} alt={`${product.title} view ${index + 1}`} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="product-detail-info">
          <h1 className="product-detail-title">{product.title}</h1>
          <div className="product-detail-brand">
            Brand: <span>{product.brand || "Unknown"}</span>
          </div>
          <div className="product-detail-category">
            Category: <span>{product.category}</span>
          </div>

          <div className="product-detail-rating">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={`star ${
                    i < Math.floor(product.rating) ? "filled" : ""
                  }`}
                >
                  ★
                </span>
              ))}
            </div>
            <span className="rating-value">{product.rating}/5</span>
            <span className="review-count">
              ({product.reviews?.length || 0} reviews)
            </span>
          </div>

          <div className="product-detail-price">
            ${product.price}
            {product.originalPrice && (
              <span className="original-price">${product.originalPrice}</span>
            )}
          </div>

          <div className="product-detail-stock">
            <span className={product.stock > 0 ? "in-stock" : "out-of-stock"}>
              {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
            </span>
          </div>

          <p className="product-detail-description">{product.description}</p>

          {product.weight ||
          product.dimensions ||
          product.warrantyInformation ||
          product.shippingInformation ? (
            <div className="product-detail-specs">
              <h3>Specifications</h3>
              <div className="specs-grid">
                {product.weight && (
                  <div className="spec-item">
                    <span className="spec-label">Weight:</span>
                    <span className="spec-value">{product.weight}</span>
                  </div>
                )}
                {product.dimensions && (
                  <>
                    <div className="spec-item">
                      <span className="spec-label">Height:</span>
                      <span className="spec-value">
                        {product.dimensions.height}
                      </span>
                    </div>
                    <div className="spec-item">
                      <span className="spec-label">Width:</span>
                      <span className="spec-value">
                        {product.dimensions.width}
                      </span>
                    </div>
                    <div className="spec-item">
                      <span className="spec-label">Depth:</span>
                      <span className="spec-value">
                        {product.dimensions.depth}
                      </span>
                    </div>
                  </>
                )}
                {product.warrantyInformation && (
                  <div className="spec-item">
                    <span className="spec-label">Warranty:</span>
                    <span className="spec-value">
                      {product.warrantyInformation}
                    </span>
                  </div>
                )}
                {product.shippingInformation && (
                  <div className="spec-item">
                    <span className="spec-label">Shipping:</span>
                    <span className="spec-value">
                      {product.shippingInformation}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ) : null}

          <div className="product-detail-actions">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="add-to-cart-btn detail"
            >
              {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
            </button>
            <button
              onClick={handleBuyNow}
              disabled={product.stock === 0}
              className="buy-now-btn"
            >
              {product.stock > 0 ? "Buy Now" : "Out of Stock"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
