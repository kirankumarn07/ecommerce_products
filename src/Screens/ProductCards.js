import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "../store/productSlice";
import { addToCart } from "../store/cartSlice";
import Button from "../components/Button";
const ProductCards = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);
  
  if (loading) return <h3>loading....</h3>;
  if (error) return <h3>error..</h3>;
  return (
    <div className="container">
      <h2>Products</h2>
      <div className="cards">
        {items.map((product) => (
          <div
            className="card"
            key={product.id}
            style={{
              width: "100px",
              padding: "2px",
              border: "2px solid black",
              borderRadius: "7px",
            }}
          >
            <img
              src={product.image}
              alt={product.title}
              style={{ width: "100px", height: "100px", objectFit: "contain" }}
            />
            <div className="card-content">
              <h4>{product.title.substring(0, 20)}</h4>
              <h4>$ {product.price}</h4>
            </div>

            <Button
              onClick={() => {
                dispatch(addToCart(product));
                alert("added to cart");
              }}
              label="add to cart"
              variant="primary"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductCards;
