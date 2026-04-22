import React from "react";
import { useDispatch, useSelector } from "react-redux";

function Cart({ products }) {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);

  return (
    <div>
      <h2>Products</h2>

      {products && products.map((p) => (
        <div key={p.id}>
          <p>{p.name} - ₹{p.price}</p>
          <button onClick={() => dispatch({ type: "ADD", payload: p })}>
            Add to Cart
          </button>
        </div>
      ))}

      <h2>Cart</h2>

      {cart && cart.map((item, i) => (
        <p key={i}>{item.name}</p>
      ))}
    </div>
  );
}

export default Cart;