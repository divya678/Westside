import React from "react";

const SingleProduct = ({ product }) => {
  return (
    <div className="col-12 col-lg-3 col-md-6 col-sm-6 mb-45">
      <div className="single-product">
        {/*=======  single product image  =======*/}
        <div className="single-product__image">
          <a className="image-wrap" href={product.link}>
            <img
              src={product.image1}
              className="img-fluid"
              alt={product.name}
            />
            <img
              src={product.image2}
              className="img-fluid"
              alt={product.name}
            />
          </a>
          {product.discount && (
            <div className="single-product__floating-badges">
              <span className="onsale">{`-${product.discount}%`}</span>
            </div>
          )}
          <div className="single-product__floating-icons">
            <span className="wishlist">
              <a
                href="#"
                data-tippy="Add to wishlist"
                data-tippy-inertia="true"
                data-tippy-animation="shift-away"
                data-tippy-delay={50}
                data-tippy-arrow="true"
                data-tippy-theme="sharpborder"
                data-tippy-placement="left"
              >
                <i className="ion-android-favorite-outline" />
              </a>
            </span>
            <span className="compare">
              <a
                href="#"
                data-tippy="Compare"
                data-tippy-inertia="true"
                data-tippy-animation="shift-away"
                data-tippy-delay={50}
                data-tippy-arrow="true"
                data-tippy-theme="sharpborder"
                data-tippy-placement="left"
              >
                <i className="ion-ios-shuffle-strong" />
              </a>
            </span>
            <span className="quickview">
              <a
                className="cd-trigger"
                href="#qv-1"
                data-tippy="Quick View"
                data-tippy-inertia="true"
                data-tippy-animation="shift-away"
                data-tippy-delay={50}
                data-tippy-arrow="true"
                data-tippy-theme="sharpborder"
                data-tippy-placement="left"
              >
                <i className="ion-ios-search-strong" />
              </a>
            </span>
          </div>
        </div>
        {/*=======  End of single product image  =======*/}

        {/*=======  single product content  =======*/}
        <div className="single-product__content">
          <div className="title">
            <h3>
              <a href={product.link}>{product.name}</a>
            </h3>
            <a href="#">Add to cart</a>
          </div>
          <div className="price">
            {product.discountedPrice ? (
              <>
                <span className="main-price discounted">
                  ${product?.price}
                </span>
                <span className="discounted-price">
                  ${product.discountedPrice}
                </span>
              </>
            ) : (
              <span className="discounted-price">
                ${product?.price}
              </span>
            )}
          </div>
        </div>
        {/*=======  End of single product content  =======*/}
      </div>
    </div>
  );
};

export default SingleProduct;
