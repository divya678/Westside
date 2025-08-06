// ProductGallery.jsx
import React from "react";

const ProductGallery = ({ images }) => {
  const smallImages = images.map(img => img.replace(/(\.[a-z]+)$/, "-100x100$1"));

  return (
    <>
      {/* Large Images */}
      <div className="shop-product__big-image-gallery-wrapper mb-30">
        <div className="single-product__floating-badges single-product__floating-badges--shop-product">
          <span className="hot">hot</span>
        </div>
        <div className="shop-product-rightside-icons">
          <span className="wishlist-icon">
            <a href="#" data-tippy="Add to wishlist" data-tippy-placement="left">
              <i className="ion-android-favorite-outline" />
            </a>
          </span>
          <span className="enlarge-icon">
            <a href="#" className="btn-zoom-popup" data-tippy="Click to enlarge" data-tippy-placement="left">
              <i className="ion-android-expand" />
            </a>
          </span>
        </div>
        <div className="shop-product__big-image-gallery-slider">
          {images.map((img, index) => (
            <div key={index} className="single-image">
              <img src={`assets/images/shop-product/${img}`} className="img-fluid" alt="product" />
            </div>
          ))}
        </div>
      </div>

      {/* Small Images */}
      <div className="shop-product__small-image-gallery-wrapper">
        <div className="shop-product__small-image-gallery-slider">
          {smallImages.map((img, index) => (
            <div key={index} className="single-image">
              <img src={`assets/images/shop-product/${img}`} className="img-fluid" alt="thumbnail" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ProductGallery;