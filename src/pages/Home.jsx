import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Home({ searchTerm, addToCart }) {
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="products">
      {filteredProducts.length > 0 ? (
        filteredProducts.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
            addToCart={addToCart}
          />
        ))
      ) : (
        <p style={{ gridColumn: "1 / -1" }}>No products found</p>
      )}
    </div>
  );
}

export default Home;
