import { Routes, Route } from "react-router-dom";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import ProductDetails from "./pages/ProductDetails";
import { useState, useEffect, useMemo, useCallback } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";

import Toast from "./components/Toast";

import { products } from "./data/products";
import { useCart } from "./hooks/useCart";
import { useReviews } from "./hooks/useReviews";

import "./App.css";

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");
  const [sortBy, setSortBy] = useState("none");
  const [searchTerm, setSearchTerm] = useState("");
  const [toastMessage, setToastMessage] = useState("");

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 2200);
  }, []);
  const { cart, addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart } = useCart();
  const { reviews, addReview } = useReviews();

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  useEffect(() => {
    document.body.classList.remove("light", "dark");
    document.body.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      return (
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.artist.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });

    if (sortBy === "low") {
      result = [...result].sort(
        (a, b) => Math.min(...a.formats.map((f) => f.price)) - Math.min(...b.formats.map((f) => f.price))
      );
    }

    if (sortBy === "high") {
      result = [...result].sort(
        (a, b) => Math.max(...b.formats.map((f) => f.price)) - Math.max(...a.formats.map((f) => f.price))
      );
    }

    if (sortBy === "title") {
      result = [...result].sort((a, b) => a.title.localeCompare(b.title));
    }

    if (sortBy === "title-desc") {
      result = [...result].sort((a, b) => b.title.localeCompare(a.title));
    }

    return result;
  }, [searchTerm, sortBy]);

return (
  <div className={`app ${theme}`}>
    <Navbar 
      cartCount={cart.length}
      toggleTheme={toggleTheme}
      theme={theme} />
    <div className="route-content">
    <Routes>
      <Route
        path="/"
        element={
          <>
            <div className="toolbar">
              <input
                type="text"
                placeholder="Search albums or artists..."
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(e.target.value)
                }
                className="search"
              />

              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value)
                }
                className="sort"
              >
                <option value="none">
                  No sorting
                </option>
                <option value="title">
                  Title: A → Z
                </option>
                <option value="title-desc">
                  Title: Z → A
                </option>
                <option value="low">
                  Price: Low → High
                </option>
                <option value="high">
                  Price: High → Low
                </option>
              </select>
            </div>

            <ProductList
              products={filteredProducts}
              addToCart={addToCart}
              showToast={showToast}
            />
          </>
        }
      />

      <Route
        path="/product/:id"
        element={
          <ProductDetails
            addToCart={addToCart}
            reviews={reviews}
            addReview={addReview}
            showToast={showToast}
          />
        }
      />

      <Route
        path="/cart"
        element={
          <CartPage
            cart={cart}
            removeFromCart={removeFromCart}
            increaseQuantity={increaseQuantity}
            decreaseQuantity={decreaseQuantity}
          />
        }
      />

      <Route
        path="/checkout"
        element={
          <CheckoutPage
            cart={cart}
            clearCart={clearCart}
          />
        }
      />
    </Routes>
    </div>
    <Toast message={toastMessage} />
  </div>
);
}
export default App;
