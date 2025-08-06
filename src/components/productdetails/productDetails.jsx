import React from "react";

const productImages = [
  "soccer-1.png",
  "soccer-2.png",
  "soccer-3.png",
  "soccer-4.jpg",
  "soccer-5.png",
  "trendcoat-1.jpg",
  "trendcoat-2.jpg",
];

const thumbnailImages = productImages.map(img =>
  img.includes(".jpg") ? img.replace(".", "-100x100.") : img.replace(".png", "-100x100.png")
);

const sizes = ["L", "M", "S", "XS"];
const colors = ["black", "blue", "brown"];
const brands = ["brand-1.png", "brand-2.png"];

const ShopProduct = () => {
  return (
    <div className="row pb-100">
      {/* Left Side - Images */}
      <div className="col-lg-6 mb-md-70 mb-sm-70">
        {/* Big Image Gallery */}
        <div className="shop-product__big-image-gallery-wrapper mb-30">
          <div className="single-product__floating-badges single-product__floating-badges--shop-product">
            <span className="hot">hot</span>
          </div>
          <div className="shop-product-rightside-icons">
            <ActionIcon
              icon="ion-android-favorite-outline"
              tooltip="Add to wishlist"
            />
            <ActionIcon
              icon="ion-android-expand"
              tooltip="Click to enlarge"
              className="btn-zoom-popup"
            />
          </div>
          <div className="shop-product__big-image-gallery-slider">
            {productImages.map((img, index) => (
              <div className="single-image" key={index}>
                <img
                  src={`assets/images/shop-product/${img}`}
                  className="img-fluid"
                  alt=""
                />
              </div>
            ))}
          </div>
        </div>

        {/* Thumbnail Gallery */}
        <div className="shop-product__small-image-gallery-wrapper">
          <div className="shop-product__small-image-gallery-slider">
            {thumbnailImages.map((img, index) => (
              <div className="single-image" key={index}>
                <img
                  src={`assets/images/shop-product/${img}`}
                  className="img-fluid"
                  alt=""
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side - Product Details */}
      <div className="col-lg-6">
        <div className="shop-product__description">
          <ProductNavigation />
          <ProductRating />
          <h2 className="shop-product__title mb-15">High waist trousers</h2>
          <ProductPrice original={180} discounted={160} />
          <p className="shop-product__short-desc mb-50">
            Hurley Dry-Fit Chino Short. Men's chino short. Outseam Length: 19. Dri-FIT Technology helps keep you dry and comfortable. Made with sweat-wicking fabric. Fitted waist with belt loops. Button waist with zip fly. Back welt pockets and coin pocket for storage. Dual side seam pockets. Heat transferred logos. 70% nylon, 24% polyester, 6% spandex. Imported.
          </p>

          <ProductBlock title="Size:" className="mb-20">
            {sizes.map(size => (
              <span className="single-size" key={size}>{size}</span>
            ))}
          </ProductBlock>

          <ProductBlock title="Color:" className="mb-20">
            <ul className="single-filter-widget--list single-filter-widget--list--color">
              {colors.map(color => (
                <li key={color} className="mb-0 pt-0 pb-0 mr-10">
                  <a href="#">
                    <span className={`color-picker ${color}`} />
                  </a>
                </li>
              ))}
            </ul>
          </ProductBlock>

          <ProductBlock title="Quantity:" className="mb-40">
            <div className="pro-qty d-inline-block mx-0 pt-0">
              <input type="text" defaultValue={1} />
            </div>
          </ProductBlock>

          <div className="shop-product__buttons mb-40">
            <a className="lezada-button lezada-button--medium" href="#">
              add to cart
            </a>
            <ActionIcon
              icon="ion-ios-shuffle"
              tooltip="Compare"
              className="lezada-compare-button ml-20"
            />
          </div>

          {/* Brands */}
          <div className="shop-product__brands mb-20">
            {brands.map((brand, index) => (
              <a href="#" key={index}>
                <img
                  src={`assets/images/brands/${brand}`}
                  className="img-fluid"
                  alt=""
                />
              </a>
            ))}
          </div>

          {/* Additional Info */}
          <div className="quick-view-other-info pb-0">
            <table>
              <tbody>
                <InfoRow title="SKU:" value="12345" />
                <InfoRow title="Categories:" value={["Fashion", "Men", "Sunglasses"]} />
                <InfoRow title="Tags:" value={["Fashion", "Men"]} />
                <tr className="single-info">
                  <td className="quickview-title">Share on:</td>
                  <td className="quickview-value">
                    <ul className="quickview-social-icons">
                      {["facebook", "twitter", "google-plus", "pinterest"].map(platform => (
                        <li key={platform}>
                          <a href="#">
                            <i className={`fa fa-${platform}`} />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============ Components ============

const ActionIcon = ({ icon, tooltip, className = "" }) => (
  <span className={className.trim()}>
    <a
      href="#"
      data-tippy={tooltip}
      data-tippy-placement="left"
      data-tippy-inertia="true"
      data-tippy-animation="shift-away"
      data-tippy-delay={50}
      data-tippy-arrow="true"
      data-tippy-theme="sharpborder"
    >
      <i className={icon} />
    </a>
  </span>
);

const ProductNavigation = () => (
  <div className="shop-product__navigation">
    <a href="shop-product-basic.html">
      <i className="ion-ios-arrow-thin-left" />
    </a>
    <a href="shop-product-basic.html">
      <i className="ion-ios-arrow-thin-right" />
    </a>
  </div>
);

const ProductRating = () => (
  <div className="shop-product__rating mb-15">
    <span className="product-rating">
      {[...Array(4)].map((_, i) => (
        <i key={i} className="active ion-android-star" />
      ))}
      <i className="ion-android-star-outline" />
    </span>
    <span className="review-link ml-20">
      <a href="#">(3 customer reviews)</a>
    </span>
  </div>
);

const ProductPrice = ({ original, discounted }) => (
  <div className="shop-product__price mb-30">
    <span className="main-price discounted">${original.toFixed(2)}</span>
    <span className="discounted-price">${discounted.toFixed(2)}</span>
  </div>
);

const ProductBlock = ({ title, children, className }) => (
  <div className={`shop-product__block ${className}`}>
    <div className="shop-product__block__title">{title}</div>
    <div className="shop-product__block__value">{children}</div>
  </div>
);

const InfoRow = ({ title, value }) => (
  <tr className="single-info">
    <td className="quickview-title">{title}</td>
    <td className="quickview-value">
      {Array.isArray(value)
        ? value.map((item, index) => (
            <React.Fragment key={index}>
              <a href="#">{item}</a>
              {index < value.length - 1 && ","}
            </React.Fragment>
          ))
        : value}
    </td>
  </tr>
);

export default ShopProduct;
