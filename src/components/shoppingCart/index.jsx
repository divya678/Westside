import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Breadcrumb from "../productListing/breadcrumb";
import { supabase } from "../../supabaseClient";
import toast from "react-hot-toast";
import { EmptyCart } from "./cartCanvas";
import useCartStore from "../../globalStore/cartStore";

const ShoppingCart = () => {
  const navigate = useNavigate();
  const [quantities, setQuantities] = useState({});
  const [btnDisable, setBtnDisbale] = useState(true);

  const breadcrumbItems = [
    { label: "HOME", link: "/" },
    { label: "SHOPPING CART", active: true },
  ];

  const handleCheckout = () => {
    navigate("/checkout");
  };

  const { cartData, fetchCart, loading, totalQuantity, totalAmount } =
    useCartStore();

  useEffect(() => {
    fetchCart();
  }, []);

  //handle wuantity chnage input
  const handleInputChange = (e, itemId) => {
    const value = e.target.value;
    const number = value.replace(/\D/g, ""); // Remove non-numeric

    setQuantities((prev) => ({
      ...prev,
      [itemId]: number === "" ? "" : Math.min(parseInt(number, 10), 1000),
    }));
  };

  //handle add to cart function
  const handleUpdateCart = async () => {
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      toast.error("Please login to update cart.");
      return;
    }

    const updates = cartData.map((item) => {
      const updatedQuantity =
        quantities[item.id] !== undefined ? quantities[item.id] : item.quantity;
      const quantity = updatedQuantity < 1 ? 1 : updatedQuantity;

      return {
        ...item,
        id: item.id, // Cart row ID
        quantity: quantity,
        total: quantity * item.price,
      };
    });

    const { error } = await supabase
      .from("Cart")
      .upsert(updates, { onConflict: "id" }); // 'id' should be your primary key

    if (error) {
      console.error("Error updating cart:", error);
      toast.error("Failed to update cart");
    } else {
      toast.success("Cart updated successfully");
      setBtnDisbale(true)
      fetchCart();
    }
  };

  const removeFromCart = async (itemId) => {
    const { error } = await supabase
      .from('Cart')
      .delete()
      .eq('id', itemId);  // 'id' is the unique identifier for the item

    if (error) {
      toast.error('Error removing item from cart:' + error);
    } else {
      toast.success('Item successfully removed from cart');
      fetchCart();
    }
  };


  return (
    <div>
      {/*=======  breadcrumb area =======*/}
      <Breadcrumb title="Shop" items={breadcrumbItems} />
      {/*=======  End of breadcrumb area =======*/}

      <div className="shopping-cart-area mb-130">
        <div className="container">
          {cartData.length > 0 ? (
            <div className="row">
              {/* Cart Table */}
              <div className="col-lg-12 mb-30">
                <div className="cart-table-container">
                  <table className="cart-table">
                    <thead>
                      <tr>
                        <th className="product-name" colSpan={2}>
                          Product
                        </th>
                        <th className="product-price">Price</th>
                        <th className="product-quantity">Quantity</th>
                        <th className="product-subtotal">Total</th>
                        <th className="product-remove" />
                      </tr>
                    </thead>
                    <tbody>
                      {cartData.map((item, index) => (
                        <tr key={index}>
                          <td className="product-thumbnail">
                            <a href={`/product-details/${item?.product_id}`}>
                              <img
                                src={item?.image[0]}
                                className="img-fluid"
                                alt={item?.product_name}
                              />
                            </a>
                          </td>
                          <td className="product-name">
                            <a href={`/product-details/${item?.product_id}`}>
                              {item?.product_name}
                            </a>
                            <span className="product-variation">
                              {item?.variation}
                            </span>
                          </td>
                          <td className="product-price">
                            <span className="price">${item?.price}</span>
                          </td>
                          <td className="product-quantity">
                            <div className="pro-qty d-inline-block mx-0">
                              <input
                                defaultValue={item?.quantity}
                                type="text"
                                value={
                                  quantities[item.id] !== undefined
                                    ? quantities[item.id]
                                    : item.quantity
                                }
                                onChange={(e) => { handleInputChange(e, item.id); setBtnDisbale(false) }}
                                onBlur={() => {
                                  if (
                                    quantities[item.id] === "" ||
                                    quantities[item.id] < 1
                                  ) {
                                    setQuantities((prev) => ({
                                      ...prev,
                                      [item.id]: 1,
                                    }));
                                  }
                                }}
                              />
                            </div>
                          </td>
                          <td className="total-price">
                            <span className="price">
                              $
                              {(
                                (quantities[item.id] !== undefined
                                  ? quantities[item.id]
                                  : item.quantity) * item.price
                              ).toFixed(2)}
                            </span>
                          </td>
                          <td className="product-remove">
                            <button onClick={() => removeFromCart(item.id)}>
                              <i className="ion-android-close" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Coupon Section */}
              <div className="col-lg-12 mb-80">
                <div className="cart-coupon-area pb-30">
                  <div className="row align-items-center">
                    <div className="col-lg-6 mb-md-30 mb-sm-30">
                      {/* <div className="lezada-form coupon-form">
                        <form action="#">
                          <div className="row">
                            <div className="col-md-7 mb-sm-10">
                              <input
                                type="text"
                                placeholder="Enter your coupon code"
                              />
                            </div>
                            <div className="col-md-5">
                              <button className="lezada-button lezada-button--medium">
                                apply coupon
                              </button>
                            </div>
                          </div>
                        </form>
                      </div> */}
                    </div>
                    <div className="col-lg-6 text-start text-lg-end">
                      <button
                        className={btnDisable ? "lezada-button-disbaled lezada-button--medium" : "lezada-button lezada-button--medium"}
                        onClick={handleUpdateCart}
                        disabled={btnDisable}
                      >
                        update cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cart Totals */}
              <div className="col-xl-4 offset-xl-8 col-lg-5 offset-lg-7">
                <div className="cart-calculation-area">
                  <h2 className="mb-40">Cart totals</h2>
                  <table className="cart-calculation-table mb-30">
                    <tbody>
                      <tr>
                        <th>SUBTOTAL</th>
                        <td className="subtotal">
                          $
                          {cartData
                            .reduce((acc, item) => {
                              const qty =
                                quantities[item.id] !== undefined
                                  ? quantities[item.id]
                                  : item.quantity;
                              return acc + qty * item.price;
                            }, 0)
                            .toFixed(2)}
                        </td>
                      </tr>
                      <tr>
                        <th>TOTAL</th>
                        <td className="total">
                          $
                          {cartData
                            .reduce((acc, item) => {
                              const qty =
                                quantities[item.id] !== undefined
                                  ? quantities[item.id]
                                  : item.quantity;
                              return acc + qty * item.price;
                            }, 0)
                            .toFixed(2)}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <div className="cart-calculation-button text-center">
                    <button
                      className="lezada-button lezada-button--medium"
                      onClick={handleCheckout}
                    >
                      proceed to checkout
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <EmptyCart />
          )}
        </div>
      </div>
      {/*=====  End of cart page content  ======*/}
    </div>
  );
};

export default ShoppingCart;
