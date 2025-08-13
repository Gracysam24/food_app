import React from "react";
import { useCart } from "../../providers/cartProvider";
import "./Cart.css";

const Cart = () => {
  const { cart, incrementQuantity, decrementQuantity } = useCart();

  const totalPrice = cart.reduce(
    (total, item) => total + item.quantity * item.price,
    0
  );

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-items">
            {cart.map((item) => (
              <li key={item.id} className="cart-item">
                <span>{item.name}</span>
                <div className="item-actions">
                  <button
                    onClick={() => decrementQuantity(item.id)}
                    disabled={item.quantity === 1}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => incrementQuantity(item.id)}>+</button>
                </div>
                <span>Price: ${item.price}</span>
              </li>
            ))}
          </ul>
          <div className="total-price">Total: ${totalPrice.toFixed(2)}</div>
          <button className="checkout-button">Checkout</button>
        </>
      )}
    </div>
  );
};

export default Cart;
