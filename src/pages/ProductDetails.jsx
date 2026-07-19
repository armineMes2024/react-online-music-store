import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";
import { stars, getAlbumKey } from "../utils/helpers";
import ProductCard from "../components/ProductCard";
import "./ProductDetails.css";
const FALLBACK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%23e7e5e4' width='400' height='400'/%3E%3Ctext x='200' y='200' text-anchor='middle' dominant-baseline='central' font-family='sans-serif' font-size='48' fill='%23a8a29e'%3E♫%3C/text%3E%3C/svg%3E";

function ProductDetails({ addToCart, reviews, addReview, showToast }) {
    const { id } = useParams();
    const product = products.find(
        (item) => item.id === Number(id)
    );
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [showForm, setShowForm] = useState(false);
    const [added, setAdded] = useState(false);
    const [rating, setRating] = useState(5);
    const [form, setForm] = useState({ name: "", text: "" });

    const fmt = product?.formats[selectedIndex];

    const albumKey = product ? getAlbumKey(product) : "";

    const productReviews = reviews[albumKey] || [];

    const related = product
        ? products.filter((p) => p.artist === product.artist && p.id !== product.id)
        : [];

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.text.trim()) return;
        addReview(albumKey, {
            name: form.name.trim(),
            rating: Number(rating),
            text: form.text.trim(),
        });
        setForm({ name: "", text: "" });
        setRating(5);
        setShowForm(false);
    };

    const handleAdd = () => {
        addToCart(product, fmt.type, quantity);
        showToast(`${product.title} (${fmt.type}) × ${quantity} added to cart`);
        setAdded(true);
        setTimeout(() => setAdded(false), 1200);
    };

    if (!product) {
        return (
            <div className="details-page">
                <h2>Album not found</h2>
                <Link to="/" className="back-link">← Back to Store</Link>
            </div>
        );
    }

    return (
        <div className="details-page">
            <Link to="/" className="back-link">← Back to Store</Link>
            <div className="details-layout">
                <div className="details-image-wrap">
                    <img
                        src={fmt.cover}
                        alt={product.title}
                        className="details-image"
                        onError={(e) => { if (e.target.src !== FALLBACK) e.target.src = FALLBACK; }}
                    />
                </div>
                <div className="details-info">
                    <h1>{product.title}</h1>
                    <p className="artist">{product.artist}</p>
                    {fmt.description && (
                        <p className="description">{fmt.description}</p>
                    )}
                    <p className="price">${fmt.price}</p>
                    <div className="stock-badge">
                        <span className={fmt.inStock ? "in-stock" : "out-of-stock"}>
                            {fmt.inStock ? "✓ In Stock" : "✕ Out of Stock"}
                        </span>
                    </div>
                    <div className="cart-row">
                        {fmt.inStock && (
                            <div className="qty-selector">
                                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                                <span>{quantity}</span>
                                <button onClick={() => setQuantity(Math.min(99, quantity + 1))}>+</button>
                            </div>
                        )}
                        <button
                            className={`add-to-cart-btn ${added ? "added" : ""}`}
                            onClick={handleAdd}
                            disabled={!fmt.inStock}
                        >
                            {added ? "✓ Added!" : fmt.inStock ? "Add to Cart" : "Unavailable"}
                        </button>
                    </div>
                    <div className="meta">
                        <div className="meta-item">
                            <span className="label">Format</span>
                            <div className="format-switch">
                                {product.formats.map((f, i) => (
                                    <button
                                        key={f.type}
                                        className={`format-btn ${i === selectedIndex ? "active" : ""} ${!f.inStock ? "unavailable" : ""}`}
                                        onClick={() => { setSelectedIndex(i); setQuantity(1); }}
                                        disabled={!f.inStock}
                                        title={!f.inStock ? `${f.type} is out of stock` : `$${f.price}`}
                                    >
                                        <span className="format-btn-label">{f.type}</span>
                                        <span className="format-btn-price">${f.price}</span>
                                        {!f.inStock && <span className="format-btn-status">Unavailable</span>}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {fmt.tracks && fmt.tracks.length > 0 && (
                <section className="tracklist-section">
                    <h2>Tracklist</h2>
                    {typeof fmt.tracks[0] === "string" ? (
                        <ol className="tracklist">
                            {fmt.tracks.map((track, i) => (
                                <li key={i}><span className="track-num">{i + 1}</span> {track}</li>
                            ))}
                        </ol>
                    ) : (
                        fmt.tracks.map((group, gi) => (
                            <div key={gi} className="track-group">
                                <h3 className="track-group-title">{group.disc}</h3>
                                <ol className="tracklist" start={1}>
                                    {group.tracks.map((track, ti) => (
                                        <li key={ti}><span className="track-num">{ti + 1}</span> {track}</li>
                                    ))}
                                </ol>
                            </div>
                        ))
                    )}
                </section>
            )}

            <section className="reviews-section">
                <div className="reviews-header">
                    <h2>Reviews ({productReviews.length})</h2>
                    <button
                        className="add-review-btn"
                        onClick={() => setShowForm(!showForm)}
                    >
                        {showForm ? "Cancel" : "Write a Review"}
                    </button>
                </div>

                {showForm && (
                    <form className="review-form" onSubmit={handleSubmit}>
                        <input
                            type="text"
                            name="name"
                            placeholder="Your name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />
                        <div className="star-rating">
                            <span>Rating:</span>
                            <div className="star-input">
                                {[1, 2, 3, 4, 5].map((n) => (
                                    <button
                                        key={n}
                                        type="button"
                                        className={`star-btn ${n <= rating ? "active" : ""}`}
                                        onClick={() => setRating(n)}
                                    >
                                        {n <= rating ? "★" : "☆"}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <textarea
                            name="text"
                            placeholder="Share your thoughts about this album..."
                            value={form.text}
                            onChange={handleChange}
                            rows={4}
                            required
                        />
                        <button type="submit" className="submit-review-btn">
                            Submit Review
                        </button>
                    </form>
                )}

                {productReviews.length === 0 ? (
                    <p className="no-reviews">No reviews yet. Be the first!</p>
                ) : (
                    <div className="reviews-list">
                        {productReviews.map((review, i) => (
                            <div key={i} className="review-card">
                                <div className="review-top">
                                    <span className="review-name">{review.name}</span>
                                    <span className="review-stars">{stars(review.rating)}</span>
                                    {review.date && (
                                        <span className="review-date">{review.date}</span>
                                    )}
                                </div>
                                <p className="review-text">{review.text}</p>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {related.length > 0 && (
                <section className="related-section">
                    <h2>More from {product.artist}</h2>
                    <div className="related-grid">
                        {related.map((p) => (
                            <ProductCard
                                key={p.id}
                                product={p}
                                addToCart={addToCart}
                                showToast={showToast}
                            />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}

export default ProductDetails;
