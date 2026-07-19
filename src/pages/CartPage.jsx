import { Link } from "react-router-dom";
import "./CartPage.css";
const FALLBACK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23e7e5e4' width='200' height='200'/%3E%3Ctext x='100' y='100' text-anchor='middle' dominant-baseline='central' font-family='sans-serif' font-size='32' fill='%23a8a29e'%3E♫%3C/text%3E%3C/svg%3E";

function CartPage({
  cart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
}) {
  const formatFromKey = (key) => key.split("|")[1];

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <Link to="/" className="back-link">← Continue Shopping</Link>
      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <Link to="/">Browse albums →</Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.key} className="cart-item">
                <img
                  src={item.cover}
                  alt={item.title}
                  className="cart-item-img"
                  onError={(e) => { if (e.target.src !== FALLBACK) e.target.src = FALLBACK; }}
                />
                <div className="cart-item-info">
                  <h3>{item.title}</h3>
                  <p className="artist">{item.artist}</p>
                  <span className="cart-item-format">{item.format || formatFromKey(item.key)}</span>
                </div>
                <span className="cart-item-price">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
                <div className="cart-item-controls">
                  <button onClick={() => decreaseQuantity(item.key)}>
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQuantity(item.key)}>
                    +
                  </button>
                  <button
                    className="remove"
                    onClick={() => removeFromCart(item.key)}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Total: <span>${total.toFixed(2)}</span></h2>
            <Link to="/checkout" className="checkout-btn">Checkout</Link>
          </div>
        </>
      )}
    </div>
  );
}

export default CartPage;
