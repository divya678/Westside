import React, { useEffect } from 'react'
import useWishlistStore from '../../globalStore/wishlistStore';

const WishlistCanvas = ()=> {
  const { wishlistData, fetchWishlist } =
    useWishlistStore();

    useEffect(() =>{
      fetchWishlist();
    },[])

  return (
    <div className="wishlist-overlay" id="wishlist-overlay">
      <div className="wishlist-overlay-close inactive" />
      <div className="wishlist-overlay-content">
        {/*=======  close icon  =======*/}
        <span className="close-icon" id="wishlist-close-icon">
          <a href="#">
            <i className="ion-android-close" />
          </a>
        </span>
        {/*=======  End of close icon  =======*/}
        {/*=======  offcanvas wishlist content container  =======*/}
        <div className="offcanvas-cart-content-container">
          <h3 className="cart-title">Wishlist</h3>
          <div className="cart-product-wrapper">
            <div className="cart-product-container  ps-scroll">
              {/*=======  single cart product  =======*/}
              {wishlistData.map(item => (
                <div className="single-cart-product">
                  <span className="cart-close-icon">
                    <a href=""><i className="ti-close" /></a>
                  </span>
                  <div className="image">
                    <a href="shop-product-basic.html">
                      <img src={item?.image[0]} className="img-fluid" alt="" />
                    </a>
                  </div>
                  <div className="content">
                    <h5><a href="shop-product-basic.html">{item?.product_name}</a></h5>
                    <p><span className="main-price discounted">${item?.price}</span> <span className="discounted-price">$180.00</span></p>
                  </div>
                </div>
              ))}

              {/*=======  End of single cart product  =======*/}

            </div>
            {/*=======  cart buttons  =======*/}
            <div className="cart-buttons">
              <a href="wishlist">view wishlist</a>
            </div>
            {/*=======  End of cart buttons  =======*/}
          </div>
        </div>
        {/*=======  End of offcanvas wishlist content container   =======*/}
      </div>
    </div>
  )
}
export default WishlistCanvas