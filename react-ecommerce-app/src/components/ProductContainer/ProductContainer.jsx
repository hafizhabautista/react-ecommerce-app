import { useState, useEffect } from "react";
import Product from "../Product/Product";
import "./ProductContainer.css";

const API_URL = "https://dummyjson.com/products";

const ProductContainer = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOption, setSortOption] = useState("default");

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((result) => {
        console.log("Products fetched:", result);
        setProducts(result.products || []);
      });
  }, []);

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => {
        console.log("Categories fetched:", data);
        setCategories(data);
      });
  }, []);

  useEffect(() => {
    if (selectedCategory === "all") {
      fetch(API_URL)
        .then((res) => res.json())
        .then((result) => setProducts(result.products || []));
    } else {
      fetch(`https://dummyjson.com/products/category/${selectedCategory}`)
        .then((res) => res.json())
        .then((result) => {
          console.log(`Products in ${selectedCategory}:`, result);
          setProducts(result.products || []);
        });
    }
  }, [selectedCategory]);

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "all" ||
        product.category.toLowerCase() === selectedCategory.toLowerCase();
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortOption === "priceLowHigh") return a.price - b.price;
      if (sortOption === "priceHighLow") return b.price - a.price;
      if (sortOption === "titleAZ") return a.title.localeCompare(b.title);
      if (sortOption === "titleZA") return b.title.localeCompare(a.title);
      return 0;
    });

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

      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="category-dropdown"
      >
        <option value="all">All Categories</option>
        {categories.map((cat, idx) => (
          <option key={idx} value={cat.slug}>
            {cat.name}
          </option>
        ))}
      </select>

      <select
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
        className="sort-dropdown"
      >
        <option value="default">Sort By</option>
        <option value="priceLowHigh">Price: Low to High</option>
        <option value="priceHighLow">Price: High to Low</option>
        <option value="titleAZ">Title: A - Z</option>
        <option value="titleZA">Title: Z - A</option>
      </select>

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
