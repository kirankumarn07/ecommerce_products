import React, { useState, useEffect } from "react";
// import Input from "../components/Input";
// import Button from "../components/Button";
import axios from "axios";
const SearchBox = () => {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) return;

    const delay = setTimeout(() => {
      fetchProducts();
    }, 500);
    return () => clearTimeout(delay);
  }, [query]);
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(
        `https://dummyjson.com/products/search?q=${query}`
      );
      setProducts(response.data.products);
    } catch (error) {
      setError("failed to load");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div>
      {/* <Input
        type="text"
        placeholder="search"
        onChange={(e) => setQuery(e.target.value)}
        style={{ width: "150px", padding: "5px" }}
      /> */}
      <input
        type="text"
        placeholder="search"
        onChange={(e) => setQuery(e.target.value)}
        style={{
          position: "absolute",
          top: 80,
          right: 5,
          width: "190px",
          borderRadius: "3px",
          padding: "5px",
          border: "1px solid gray",
          paddingTop: "2px",
        }}
      />
      {loading && <p>Loading ...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <div>
        {products.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              borderRadius: "8px",
              marginBottom: "10px",
              marginTop: "60px",
              display: "flex",
              gap: "15px",
              alignItems: "center",
            }}
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              style={{ width: "50px", height: "50px", objectFit: "cover" }}
            />
            <h3>{item.title}</h3>
            <p>price: ${item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchBox;
