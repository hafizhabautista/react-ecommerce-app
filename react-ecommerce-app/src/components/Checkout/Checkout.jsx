import { useLocation, Link } from "react-router-dom";
import "./Checkout.css";

const Checkout = () => {
  const location = useLocation();
  const { cart, total } = location.state || { cart: [], total: 0 };

  return (
    <div className="checkout">
      <h1> Thanks for your order!</h1>
      <p>Your items will be delivered soon.</p>

      <div className="checkout-summary">
        <h2>Order Summary</h2>
        {cart.length > 0 ? (
          <ul>
            {cart.map((item) => (
              <li key={item.id}>
                {item.title} × {item.qty} = $
                {(item.price * item.qty).toFixed(2)}
              </li>
            ))}
          </ul>
        ) : (
          <p>No items ordered.</p>
        )}
        <h3>Total: ${total.toFixed(2)}</h3>
      </div>

      <Link to="/" className="checkout-btn">
        ⬅ Back to Home
      </Link>
    </div>
  );
};

export default Checkout;
