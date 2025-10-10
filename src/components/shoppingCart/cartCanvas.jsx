import { useEffect } from "react";
import useCartStore from "../../globalStore/cartStore";
import { HashLoader } from "react-spinners";

export const EmptyCart = () => {
  return (
    <div className="text-center pt-20">
      <h2 className="text-xl font-semibold mb-2">Your cart is empty</h2>
      <p className="text-gray-500 mb-6">
        Browse our products and find something you like!
      </p>

      <a
        href="/products"
        className=" cart-buttons lezada-button lezada-button--medium"
      >
        Continue Shopping
      </a>
    </div>
  );
};

const OffCanvasCart = () => {

  const { cartData, fetchCart, loading, totalQuantity, totalAmount } =
    useCartStore();

  useEffect(() => {
    fetchCart();
  }, []);



  const subtotal = cartData.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  // if (loading) return <HashLoader></HashLoader>;

  return (
    <div className="cart-overlay" id="cart-overlay">
      <div className="cart-overlay-close inactive" />
      <div className="cart-overlay-content">
        {/*=======  close icon  =======*/}
        <span className="close-icon" id="cart-close-icon">
          <a href="">
            <i className="ion-android-close" />
          </a>
        </span>
        {/*=======  End of close icon  =======*/}
        {/*=======  offcanvas cart content container  =======*/}
        <div className="offcanvas-cart-content-container">
          <h3 className="cart-title">Cart</h3>
          {cartData.length > 0 ? (
            <div className="cart-product-wrapper">
              <div className="cart-product-container ps-scroll">
                {/*=======  single cart product  =======*/}
                {cartData.map((item) => (
                  <div className="single-cart-product">
                    <span className="cart-close-icon">
                      <a href="#">
                        <i className="ti-close" />
                      </a>
                    </span>
                    <div className="image">
                      <a href="shop-product-basic.html">
                        <img
                          src={item?.image[0]}
                          className="img-fluid"
                          alt=""
                        />
                      </a>
                    </div>
                    <div className="content">
                      <h5>
                        <a href="shop-product-basic.html">
                          {item?.product_name}
                        </a>
                      </h5>
                      <p>
                        <span className="cart-count">{item?.quantity} x </span>{" "}
                        <span className="discounted-price">${item?.price}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              {/*=======  subtotal calculation  =======*/}
              <p className="cart-subtotal">
                <span className="subtotal-title">Subtotal:</span>
                <span className="subtotal-amount">${subtotal}</span>
              </p>
              {/*=======  End of subtotal calculation  =======*/}
              {/*=======  cart buttons  =======*/}
              <div className="cart-buttons">
                <a href="/shopping-cart">view cart</a>
                <a href="checkout">checkout</a>
              </div>
              {/*=======  End of cart buttons  =======*/}
              {/*=======  free shipping text  =======*/}
              <p className="free-shipping-text">
                Free Shipping on All Orders Over $100!
              </p>
              {/*=======  End of free shipping text  =======*/}
            </div>
          ) : (
            <EmptyCart />
          )}
        </div>
        {/*=======  End of offcanvas cart content container   =======*/}
      </div>
    </div>
  );
};

export default OffCanvasCart;
