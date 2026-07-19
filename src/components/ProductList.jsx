import ProductCard from "../components/ProductCard";

function ProductList({
  products,
  addToCart,
  showToast,
}) {
  return (
    <div className="products">
      {products.map((product, i) => (
        <div key={product.id} className="product-cell" style={{ animationDelay: `${i * 0.05}s` }}>
          <ProductCard
            product={product}
            addToCart={addToCart}
            showToast={showToast}
          />
        </div>
      ))}
    </div>
  );
}

export default ProductList;
