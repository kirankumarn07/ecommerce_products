// src/components/ProductList.js
import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";

const products = [
  { id: 1, name: "iPhone 15", price: 70000 },
  { id: 2, name: "MacBook Air", price: 120000 },
  { id: 3, name: "AirPods Pro", price: 25000 },
];

const ProductList = () => {
  const dispatch = useDispatch();
 const handleButton=(p)=>{
   dispatch(addToCart(p))
   alert("send to cart")
 }
  return (
    <div style={{ padding: "20px" }}>
      <h2>Products</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "15px",
              width: "200px",
              textAlign: "center",
            }}
          >
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <button
              onClick={handleButton}
              style={{
                padding: "8px 12px",
                background: "green",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
