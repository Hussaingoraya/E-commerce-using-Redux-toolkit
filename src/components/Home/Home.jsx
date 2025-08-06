import { useState, useEffect } from "react";

import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../../features/products/productsApi";
import { addToCart } from "../../features/cart/cartSlice";
import { toast } from "react-toastify";
import "./Home.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import firstimage from '../../assets/images/jewel.jpg'
import secondimage from '../../assets/images/jewelr.jpg'
import thirdimage from '../../assets/images/mens.jpg'
export default function Home() {
  const dispatch = useDispatch();
  const status = useSelector((state) => state.products.status);
  const error = useSelector((state) => state.products.error);

  const allProducts = useSelector((state) => state.products.items);
  const [activeTab, setActiveTab] = useState("men's clothing");

  const categories = [
    "men's clothing",
    "women's clothing",
    "electronics",
    "jewelery",
  ];

  const filteredProducts = allProducts.filter(
    (product) => product.category === activeTab
  );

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
  const handleAddtoCart = (id) => {
    dispatch(addToCart(id));
    toast.success("Product added to cart!");
  };

  return (
    <>
      <div
        id="heroCarousel"
        className="carousel slide mb-5 container-fluid"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src={thirdimage}
              className="d-block w-100"
              alt="Men's Clothing"
            />
          </div>
          <div className="carousel-item">
            <img
              src={firstimage}
              className="d-block w-100"
              alt="Electronics"
            />
          </div>
          <div className="carousel-item">
            <img
              src={secondimage}
              className="d-block w-100"
              alt="Jewelry"
            />
          </div>
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      <div className="container mt-4">
        <ul className="nav nav-tabs mb-4">
          {categories.map((cat) => (
            <li className="nav-item" key={cat}>
              <button
                className={`nav-link ${activeTab === cat ? "active" : ""}`}
                onClick={() => setActiveTab(cat)}
              >
                {cat.toUpperCase()}
              </button>
            </li>
          ))}
        </ul>

        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
          {filteredProducts.map((product) => (
            <div className="col" key={product.id}>
              <div className="card h-100 shadow-sm rounded">
                <img
                  src={product.image}
                  className="card-img-top p-3"
                  style={{ height: "250px", objectFit: "contain" }}
                  alt={product.title}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">
                    {product.title.split(" ").slice(0, 4).join(" ")}...
                  </h5>
                  <p className="card-text text-muted">${product.price}</p>
                  <p className="text-sm text-secondary">
                    ⭐ {product.rating.rate} ({product.rating.count} reviews)
                  </p>
                  <button
                    onClick={() => handleAddtoCart(product)}
                    className="btn btn-warning mt-auto w-100"
                  >
                    Add to Cart 🛒
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
