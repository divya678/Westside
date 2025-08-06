import React, { useState, useEffect } from "react";
import { supabase } from '../../../supabaseClient';

const CartSummary = ({cartData, shippingFee}) => {


  const subtotal = cartData.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const grandTotal = subtotal + shippingFee;

  return (
    <div className="col-12 mb-60">
      <h4 className="checkout-title">Cart Total</h4>
      <div className="checkout-cart-total">
        <h4>
          Product <span>Total</span>
        </h4>
        <ul>
          {cartData.length > 0 ? (
            cartData.map((item) => (
              <li key={item.id}>
                {item.product_name} x {item.quantity}
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </li>
            ))
          ) : (
            <li>No products in cart</li>
          )}
        </ul>
        <p>
          Sub Total <span>${subtotal.toFixed(2)}</span>
        </p>
        <p>
          Shipping Fee <span>${shippingFee.toFixed(2)}</span>
        </p>
        <h4>
          Grand Total <span>${grandTotal.toFixed(2)}</span>
        </h4>
      </div>
    </div>
  );
};

export default CartSummary;
