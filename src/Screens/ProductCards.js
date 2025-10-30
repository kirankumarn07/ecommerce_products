import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "../store/productSlice";
import { addToCart } from "../store/cartSlice";
import Button from "../components/Button";

const PAGE_SIZE = 5;

const ProductCards = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.product);
  const [page, setPage] = useState(1);

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  // Derived data using useMemo (efficient)
  const paginatedProducts = useMemo(() => {
    const startIndex = (page - 1) * PAGE_SIZE;
    const endIndex = startIndex + PAGE_SIZE;
    return items.slice(startIndex, endIndex);
  }, [page, items]);

  const totalPages = Math.ceil(items.length / PAGE_SIZE);

  if (loading) return <h3>Loading...</h3>;
  if (error) return <h3>Error: {error}</h3>;

  return (
    <div className="container" style={{ padding: "20px" }}>
      <h2>Products</h2>

      {/* Cards */}
      <div className="cards" style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {paginatedProducts.map((product) => (
          <div
            className="card"
            key={product.id}
            style={{
              width: "160px",
              padding: "10px",
              border: "2px solid black",
              borderRadius: "7px",
              textAlign: "center",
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
                alert("Added to cart");
              }}
              label="Add to Cart"
              variant="primary"
            />
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      <div
        className="pagination"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "20px",
          gap: "10px",
        }}
      >
        <Button
          label="Prev"
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={page === 1}
        />
        <span>
          Page {page} of {totalPages}
        </span>
        <Button
          label="Next"
          onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={page === totalPages}
        />
      </div>
    </div>
  );
};

export default ProductCards;
