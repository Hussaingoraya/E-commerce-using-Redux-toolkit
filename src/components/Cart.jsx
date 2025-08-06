import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeItem,
  increaseQuantity,
  decreaseQuantity,
} from "../features/cart/cartSlice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleCheckout = () => {
    navigate("/checkout");
  };
  const { items: cartItem, tempItems } = useSelector((state) => state.cart);
  const totalAmount = cartItem.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  if (cartItem.length === 0) {
    return (
      <div className="container mt-5 text-center">
        <h3>Your cart is empty 🛒</h3>
      </div>
    );
  }
  const handleDelete = (id) => {
    dispatch(removeItem(id));
    toast.error("Item Deleted ");
  };
  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">🛒 Your Cart</h2>
      <div className="table-responsive">
        <table
          style={{ boxShadow: "  rgba(0, 0, 0, 0.35) 0px 5px 15px" }}
          className="table table-bordered text-center align-middle"
        >
          <thead className="table-primary">
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Total</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {cartItem.map((item) => (
              <tr key={item.id}>
                <td>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ height: "60px", objectFit: "contain" }}
                  />
                </td>
                <td>{item.title}</td>
                <td>${item.price.toFixed(2)}</td>
                <td>
                  <div className="d-flex flex-wrap justify-content-center align-items-center gap-2">
    <button
      className="btn btn-sm btn-danger"
      onClick={() => dispatch(decreaseQuantity(item.id))}
    >
      -
    </button>

    <span className="fw-bold">{item.quantity}</span>

    <button
      className="btn btn-sm btn-success"
      onClick={() => dispatch(increaseQuantity(item.id))}
    >
      +
    </button>
  </div>
                </td>
                <td>${(item.price * item.quantity).toFixed(2)}</td>
                <td>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(item.id)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="text-end mt-4">
        <h4>
          Total: <span className="text-success">${totalAmount.toFixed(2)}</span>
        </h4>
        <button onClick={handleCheckout} className="btn btn-success mt-2">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
