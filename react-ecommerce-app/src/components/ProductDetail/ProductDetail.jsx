import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const API_URL = "https://dummyjson.com/products";

const ProductDetail = ({ addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/${id}`)
      .then((res) => res.json())
      .then((result) => {
        setProduct(result);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const addCartHandler = () => {
    if (!product) return;
    addToCart({ id: product.id, title: product.title, price: product.price });
  };

  if (loading) return <p>Loading...</p>;
  if (!product) return <p>Product not found</p>;

  return (
    <div style={{ display: "flex", gap: "2rem", padding: "1rem" }}>
      <div>
        <img
          src={product.thumbnail}
          alt={product.title}
          style={{ maxWidth: "300px" }}
        />
      </div>
      <div>
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <h3>${product.price}</h3>
        <button onClick={addCartHandler}>Add to Cart</button>
        <br />
        <button onClick={() => navigate("/")}>Back to Products</button>
      </div>
    </div>
  );
};

export default ProductDetail;
