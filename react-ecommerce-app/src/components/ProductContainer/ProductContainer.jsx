import { useState, useEffect } from "react";

const API_URL = "https://dummyjson.com/products";

import Product from "../Product/Product";

const ProductContainer = ({ addToCart }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((result) => {
        console.log(result);

        const tempProducts = result?.products || [];

        setProducts(tempProducts);
      });
  }, []);

  return (
    <div>
      <h1>Products</h1>
      {products.map((product) => (
        <Product
          key={product.id}
          thumbnail={product.thumbnail}
          id={product.id}
          price={product.price}
          description={product.description}
          title={product.title}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
};

export default ProductContainer;
