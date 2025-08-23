import { useNavigate } from "react-router-dom";
import "./CartPage.css";

const CartPage = ({
  cart,
  incrementQty,
  decrementQty,
  removeFromCart,
  clearCart,
}) => {
  const navigate = useNavigate();
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <h2 className="cart-title">Your Cart</h2>
        <p>No items yet.</p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2 className="cart-title">Your Cart</h2>

      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.thumbnail} alt={item.title} />

            <div className="cart-item-info">
              <div className="cart-item-title">{item.title}</div>
              <div className="cart-item-price">${item.price}</div>
            </div>

            <div className="cart-qty">
              <button
                onClick={() => decrementQty(item.id)}
                disabled={item.qty === 1}
              >
                -
              </button>
              <span>{item.qty}</span>
              <button onClick={() => incrementQty(item.id)}>+</button>
            </div>

            <div className="cart-item-price">
              ${(item.price * item.qty).toFixed(2)}
            </div>

            <button
              className="remove-btn"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="cart-actions">
        <button className="clear-btn" onClick={clearCart}>
          Clear Cart
        </button>
        <div className="cart-total">Total: ${total.toFixed(2)}</div>
      </div>

      <div className="checkout-action">
        <button
          className="checkout-btn"
          onClick={() => navigate("/checkout", { state: { cart, total } })}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default CartPage;
