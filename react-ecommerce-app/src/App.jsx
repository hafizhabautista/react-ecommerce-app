import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";

import "./App.css";

import ProductContainer from "./components/ProductContainer/ProductContainer";
import CartItem from "./components/CartItem/CartItem";
import ProductDetail from "./components/ProductDetail/ProductDetail";
import CartPage from "./components/CartPage/CartPage";

const App = () => {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart((prev) => {
      const found = prev.find((p) => p.id === item.id);
      if (found) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const incrementQty = (id) =>
    setCart((prev) =>
      prev.map((p) => (p.id === id ? { ...p, qty: p.qty + 1 } : p))
    );

  const decrementQty = (id) =>
    setCart((prev) =>
      prev.flatMap((p) => {
        if (p.id !== id) return [p];
        const next = p.qty - 1;
        return next > 0 ? [{ ...p, qty: next }] : [];
      })
    );

  const removeFromCart = (id) =>
    setCart((prev) => prev.filter((p) => p.id !== id));

  const clearCart = () => setCart([]);

  const itemCount = cart.reduce((total, item) => total + item.qty, 0);

  return (
    <Router>
      <nav
        style={{
          display: "flex",
          gap: 16,
          padding: 12,
          borderBottom: "1px solid #eee",
        }}
      >
        <Link to="/">Products</Link>
        <Link to="/cart">Cart ({itemCount})</Link>
      </nav>

      <Routes>
        <Route path="/" element={<ProductContainer addToCart={addToCart} />} />
        <Route
          path="/products/:id"
          element={<ProductDetail addToCart={addToCart} />}
        />
        <Route
          path="/cart"
          element={
            <CartPage
              cart={cart}
              incrementQty={incrementQty}
              decrementQty={decrementQty}
              removeFromCart={removeFromCart}
              clearCart={clearCart}
            />
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
