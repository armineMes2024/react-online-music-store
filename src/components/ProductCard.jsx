import "./ProductCard.css";
import { Link } from "react-router-dom";
const FALLBACK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%23e7e5e4' width='400' height='400'/%3E%3Ctext x='200' y='200' text-anchor='middle' dominant-baseline='central' font-family='sans-serif' font-size='48' fill='%23a8a29e'%3E♫%3C/text%3E%3C/svg%3E";
function ProductCard({ product, addToCart, showToast }) {
    const first = product.formats[0];
    const allOutOfStock = product.formats.every((f) => !f.inStock);

    const handleAddSingle = (e) => {
        e.preventDefault();
        const fmt = product.formats.find((f) => f.inStock);
        if (fmt) {
            addToCart(product, fmt.type);
            showToast(`${product.title} (${fmt.type}) added to cart`);
        }
    };

    const handlePickFormat = (e, fmt) => {
        e.preventDefault();
        if (!fmt.inStock) return;
        addToCart(product, fmt.type);
        showToast(`${product.title} (${fmt.type}) added to cart`);
    };

    const hasMultipleFormats = product.formats.length > 1;

    return (
        <div className={`card ${allOutOfStock ? "out-of-stock" : ""}`}>
            <Link to={`/product/${product.id}`} className="card-img-wrap">
                <img src={first?.cover} alt={product.title} onError={(e) => { if (e.target.src !== FALLBACK) e.target.src = FALLBACK; }} />
            </Link>
            <div className="card-body">
                <Link to={`/product/${product.id}`}>
                    <h3>{product.title}</h3>
                </Link>
                <p className="artist">{product.artist}</p>
                <span className={`stock-tag ${allOutOfStock ? "out" : "in"}`}>
                    {allOutOfStock ? "Out of Stock" : "In Stock"}
                </span>
                {hasMultipleFormats ? (
                    <div className="format-picker">
                        {product.formats.map((fmt) => (
                            <button
                                key={fmt.type}
                                className={`format-option ${!fmt.inStock ? "unavailable" : ""}`}
                                onClick={(e) => handlePickFormat(e, fmt)}
                                disabled={!fmt.inStock}
                                title={!fmt.inStock ? `${fmt.type} edition is out of stock` : `Add ${fmt.type} to cart`}
                            >
                                <span className="format-option-label">{fmt.type}</span>
                                <span className="format-option-price">${fmt.price.toFixed(2)}</span>
                                {!fmt.inStock && <span className="format-option-status">Unavailable</span>}
                            </button>
                        ))}
                    </div>
                ) : (
                    <>
                        <p className="price">${first?.price.toFixed(2)}</p>
                        <button onClick={handleAddSingle} disabled={allOutOfStock}>
                            {allOutOfStock ? "Unavailable" : "Add to Cart"}
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}

export default ProductCard;
