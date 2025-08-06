import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { clearCart } from "../features/cart/cartSlice";

export default function Checkout() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const navigate = useNavigate();
  const handlePlaceOrder = () => {
    toast.success("Order Placed Successfully ");
    dispatch(clearCart());
    setTimeout(() => {
      navigate("/");
    }, 3000);
  };

  return (
    <>
      <div className="container mt-5">
        <h2 className="mb-4 text-center">🧾 Checkout</h2>
        <div className="row">
          {/* Billing Form */}
          <div className="col-md-6">
            <h4>Billing Details</h4>
            <form>
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Address</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="1234 Main St"
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">City</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Gujranwala"
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">ZIP / Postal Code</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="12345"
                  required
                />
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="col-md-6">
            <h4>Order Summary</h4>
            <ul className="list-group mb-3">
              {cartItems.map((item) => (
                <li
                  key={item.id}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                    <img
                  src={item.image}
                  alt={item.title}
                  style={{ height: "50px", objectFit: "contain" }}
                />
                  <div>
                    {item.title.split(" ").slice(0, 3).join(" ")}...
                    <br />
                    <small className="text-muted">Qty: {item.quantity}</small>
                  </div>
                  <span className="text-muted">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </li>
              ))}
              <li className="list-group-item d-flex justify-content-between">
                <strong>Total (USD)</strong>
                <strong>${totalAmount.toFixed(2)}</strong>
              </li>
            </ul>
            <button
              className="btn btn-success w-100"
              onClick={handlePlaceOrder}
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
