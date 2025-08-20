import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import "./Product.css";

const Product = ({ id, title, price, thumbnail, addToCart }) => {
  const navigate = useNavigate();

  const addCartHandler = (e) => {
    e.stopPropagation();
    addToCart({ id, title, price, thumbnail });

    toast.success(`${title} added to cart!`);
  };

  return (
    <div className="product-card" onClick={() => navigate(`/products/${id}`)}>
      <div className="product-image">
        <img src={thumbnail} alt={title} />
      </div>

      <div className="product-info">
        <h2 className="product-title">{title}</h2>
        <h3 className="product-price">${price}</h3>

        <button className="add-to-cart-btn" onClick={addCartHandler}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default Product;
