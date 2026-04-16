import { useEffect, useState } from "react";
import ProductCart from "../components/ProductCart";

const Home = ({ cart, setCart }) => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  //fetch api

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  //filter products

  const filterProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="container">
      <input
        type="text"
        placeholder="Search Product"
        className="search"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="products">
        {filterProducts.map((product) => (
          <ProductCart
            key={product.id}
            product={product}
            cart={cart}
            setCart={setCart}
          />
        ))}
      </div>
    </div>
  );
};
export default Home;
