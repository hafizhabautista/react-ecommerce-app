import { useState, useEffect } from "react";
import Product from "../Product/Product";
import "./ProductContainer.css";

const API_URL = "https://dummyjson.com/products";

const ProductContainer = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((result) => {
        const tempProducts = result?.products || [];
        setProducts(tempProducts);
      });
  }, []);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="product-container">
      <h1 className="product-heading">Products</h1>

      <input
        type="text"
        placeholder="Search Products"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-bar"
      />

      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <Product
              key={product.id}
              thumbnail={product.thumbnail}
              id={product.id}
              price={product.price}
              description={product.description}
              title={product.title}
              addToCart={addToCart}
            />
          ))
        ) : (
          <p className="no-products">No products found.</p>
        )}
      </div>
    </div>
  );
};

export default ProductContainer;
