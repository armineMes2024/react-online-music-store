import { useState } from "react";
import { Link } from "react-router-dom";
import "./CheckoutPage.css";
const FALLBACK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23e7e5e4' width='200' height='200'/%3E%3Ctext x='100' y='100' text-anchor='middle' dominant-baseline='central' font-family='sans-serif' font-size='32' fill='%23a8a29e'%3E♫%3C/text%3E%3C/svg%3E";

function CheckoutPage({ cart, clearCart }) {
  const formatFromKey = (key) => key.split("|")[1];
  const [placed, setPlaced] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    country: "",
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    clearCart();
    setPlaced(true);
  };

  if (placed) {
    return (
      <div className="checkout-page">
        <div className="order-confirmed">
          <div className="check-icon">✓</div>
          <h1>Order Confirmed!</h1>
          <p>Thank you, {form.name}. Your order has been placed.</p>
          <p className="email-note">
            A confirmation will be sent to {form.email}.
          </p>
          <Link to="/" className="continue-link">
            Continue Shopping →
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="checkout-page">
        <div className="empty-checkout">
          <h1>Checkout</h1>
          <p>Your cart is empty. Add some items before checking out.</p>
          <Link to="/" className="continue-link">
            Browse albums →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <Link to="/cart" className="back-link">← Back to Cart</Link>
      <h1>Checkout</h1>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Shipping Details</h2>

          <label>
            Full Name
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Address
            <input
              type="text"
              name="address"
              value={form.address}
              onChange={handleChange}
              required
            />
          </label>

          <div className="form-row">
            <label>
              City
              <input
                type="text"
                name="city"
                value={form.city}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              ZIP Code
              <input
                type="text"
                name="zip"
                value={form.zip}
                onChange={handleChange}
                required
              />
            </label>
          </div>

          <label>
            Country
            <input
              type="text"
              name="country"
              value={form.country}
              onChange={handleChange}
              required
            />
          </label>

          <button type="submit" className="place-order-btn">
            Place Order — ${total.toFixed(2)}
          </button>
        </form>

        <aside className="order-summary">
          <h2>Order Summary</h2>
          <div className="summary-items">
            {cart.map((item) => (
              <div key={item.key} className="summary-item">
                <img src={item.cover} alt={item.title} onError={(e) => { if (e.target.src !== FALLBACK) e.target.src = FALLBACK; }} />
                <div className="summary-item-info">
                  <h4>{item.title}</h4>
                  <p>{item.artist}</p>
                  <span className="qty">{(item.format || formatFromKey(item.key))} · Qty: {item.quantity}</span>
                </div>
                <span className="summary-item-price">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
          <div className="summary-total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default CheckoutPage;
