import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productsApi";
import { addToCart } from "../features/cart/cartSlice";
import { toast } from "react-toastify";

export default function ProductList() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);
  const status = useSelector((state) => state.products.status);
  const error = useSelector((state) => state.products.error);
  console.log(products);
  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  if (status === "loading") {
    return <p className="text-center mt-5">Loading products...</p>;
  }

  if (status === "failed") {
    return <p className="text-center mt-5 text-danger">Error: {error}</p>;
  }

  return (
    <>
      <div className="container mt-5">
        <h2 className="text-center mb-4">Products</h2>
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
          {" "}
          {products.map((product) => (
            <div className="col" key={product.id}>
              <div className="card h-100 shadow rounded">
                <img
                  src={product.image}
                  className="card-img-top"
                  alt="..."
                  style={{
                    height: "250px",
                    objectFit: "contain",
                    padding: "10px",
                  }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title" style={{ textAlign: "center" }}>
                    {product.title.split(" ").slice(0, 3).join(" ")}...
                  </h5>

                  <h5 className="text-center text-muted">
                    Price: ${product.price}
                  </h5>

                  <div className="mt-auto">
                    <button
                      className="btn btn-warning w-100"
                      onClick={() => {
                        console.log("Clicked product ID:", product);
                        dispatch(addToCart(product));
                        toast.success("Product added to cart!");
                      }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
