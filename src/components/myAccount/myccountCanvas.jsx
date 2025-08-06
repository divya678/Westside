import React from 'react'

export default function MyAccountCanvas() {
  return (
   <div className="account-overlay" id="account-overlay">
        <div className="account-overlay-close inactive" />
        <div className="account-overlay-content">
          {/*=======  close icon  =======*/}
          <span className="close-icon" id="account-close-icon">
            <a href="#">
              <i className="ion-android-close" />
            </a>
          </span>
          {/*=======  End of close icon  =======*/}
          {/*=======  offcanvas account content container  =======*/}
          <div className="offcanvas-cart-content-container">
            <h3 className="cart-title">My Account</h3>
            <div className="cart-product-wrapper">
              <div className="cart-product-container  ps-scroll">
                {/*=======  single cart product  =======*/}
                <div className="single-cart-product">
                  <span className="cart-close-icon">
                    <a href="#"><i className="ti-close" /></a>
                  </span>
                  <div className="image">
                    <a href="shop-product-basic.html">
                      <img src="assets/images/cart-product-image/01.jpg" className="img-fluid" alt="" />
                    </a>
                  </div>
                  <div className="content">
                    <h5><a href="shop-product-basic.html">Dark Brown Leather Watch</a></h5>
                    <p><span className="main-price discounted">$200.00</span> <span className="discounted-price">$180.00</span></p>
                  </div>
                </div>
                {/*=======  End of single cart product  =======*/}
                {/*=======  single cart product  =======*/}
                <div className="single-cart-product">
                  <span className="cart-close-icon">
                    <a href="#"><i className="ti-close" /></a>
                  </span>
                  <div className="image">
                    <a href="shop-product-basic.html">
                      <img src="assets/images/cart-product-image/02.jpg" className="img-fluid" alt="" />
                    </a>
                  </div>
                  <div className="content">
                    <h5><a href="shop-product-basic.html">Dining Chair</a></h5>
                    <p><span className="main-price discounted">$300.00</span> <span className="discounted-price">$220.00</span></p>
                  </div>
                </div>
                {/*=======  End of single cart product  =======*/}
                {/*=======  single cart product  =======*/}
                <div className="single-cart-product">
                  <span className="cart-close-icon">
                    <a href="#"><i className="ti-close" /></a>
                  </span>
                  <div className="image">
                    <a href="shop-product-basic.html">
                      <img src="assets/images/cart-product-image/03.jpg" className="img-fluid" alt="" />
                    </a>
                  </div>
                  <div className="content">
                    <h5><a href="shop-product-basic.html">Creative Wooden Stand</a></h5>
                    <p><span className="main-price discounted">$100.00</span> <span className="discounted-price">$80.00</span></p>
                  </div>
                </div>
                {/*=======  End of single cart product  =======*/}
                {/*=======  single cart product  =======*/}
                <div className="single-cart-product">
                  <span className="cart-close-icon">
                    <a href="#"><i className="ti-close" /></a>
                  </span>
                  <div className="image">
                    <a href="shop-product-basic.html">
                      <img src="assets/images/cart-product-image/01.jpg" className="img-fluid" alt="" />
                    </a>
                  </div>
                  <div className="content">
                    <h5><a href="shop-product-basic.html">Dark Brown Leather Watch</a></h5>
                    <p><span className="main-price discounted">$200.00</span> <span className="discounted-price">$180.00</span></p>
                  </div>
                </div>
                {/*=======  End of single cart product  =======*/}
                {/*=======  single cart product  =======*/}
                <div className="single-cart-product">
                  <span className="cart-close-icon">
                    <a href="#"><i className="ti-close" /></a>
                  </span>
                  <div className="image">
                    <a href="shop-product-basic.html">
                      <img src="assets/images/cart-product-image/02.jpg" className="img-fluid" alt="" />
                    </a>
                  </div>
                  <div className="content">
                    <h5><a href="shop-product-basic.html">Creative Wooden Stand</a></h5>
                    <p><span className="main-price discounted">$200.00</span> <span className="discounted-price">$180.00</span></p>
                  </div>
                </div>
                {/*=======  End of single cart product  =======*/}
              </div>
              {/*=======  cart buttons  =======*/}
              <div className="cart-buttons">
                <a href="/myaccount">My Account</a>
              </div>
              <div className="cart-buttons">
                <a href="#">Logout</a>
              </div>
              {/*=======  End of cart buttons  =======*/}
            </div>
          </div>
          {/*=======  End of offcanvas account content container   =======*/}
        </div>
      </div>
  )
}
