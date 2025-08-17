import { useNavigate } from "react-router-dom";

const Product = ({ id, title, description, price, thumbnail, addToCart }) => {
  const navigate = useNavigate();

  const addCartHandler = (e) => {
    e.stopPropagation();
    addToCart({ id, title, price, thumbnail });
  };

  return (
    <div onClick={() => navigate(`/products/${id}`)}>
      <div>
        <img src={thumbnail} alt={`${title} ${description}`} />
      </div>
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
        <h3>{price}</h3>

        <button onClick={addCartHandler}>Add to Cart</button>
      </div>
    </div>
  );
};

export default Product;
