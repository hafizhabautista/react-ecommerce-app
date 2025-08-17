const CartPage = ({
  cart,
  incrementQty,
  decrementQty,
  removeFromCart,
  clearCart,
}) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cart.length === 0) {
    return (
      <div style={{ padding: 16 }}>
        <h2>Your Cart</h2>
        <p>No items yet.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Your Cart</h2>

      <div style={{ display: "grid", gap: 12, maxWidth: 700 }}>
        {cart.map((item) => (
          <div
            key={item.id}
            style={{
              display: "grid",
              gridTemplateColumns: "auto 1fr auto auto auto",
              alignItems: "center",
              gap: 12,
              border: "1px solid #eee",
              borderRadius: 8,
              padding: 12,
            }}
          >
            {/* Product Thumbnail */}
            <img
              src={item.thumbnail}
              alt={item.title}
              style={{
                width: 60,
                height: 60,
                objectFit: "cover",
                borderRadius: 6,
              }}
            />

            {/* Title + Price */}
            <div>
              <div style={{ fontWeight: 600 }}>{item.title}</div>
              <div>${item.price}</div>
            </div>

            {/* Quantity Controls */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button
                onClick={() => decrementQty(item.id)}
                disabled={item.qty === 1}
              >
                -
              </button>
              <span>{item.qty}</span>
              <button onClick={() => incrementQty(item.id)}>+</button>
            </div>

            {/* Subtotal */}
            <div style={{ minWidth: 80, textAlign: "right" }}>
              ${(item.price * item.qty).toFixed(2)}
            </div>

            {/* Remove Button */}
            <div>
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      {/* Total + Clear Cart */}
      <div
        style={{
          marginTop: 16,
          display: "flex",
          justifyContent: "space-between",
          maxWidth: 700,
        }}
      >
        <button onClick={clearCart}>Clear Cart</button>
        <div style={{ fontSize: 18, fontWeight: 700 }}>
          Total: ${total.toFixed(2)}
        </div>
      </div>
    </div>
  );
};

export default CartPage;
