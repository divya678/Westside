import React, { useState } from "react";

const ProductTabs = ({ description, additionalInfo, reviews }) => {
  const [activeTab, setActiveTab] = useState("description");

  console.log(additionalInfo, "dataadd");

  return (
    <div className="shop-product__description-tab pt-100">
      {/* ===== Tabs Header ===== */}
      <div className="tab-product-navigation tab-product-navigation--product-desc mb-50">
        <div className="nav nav-tabs justify-content-center" role="tablist">
          <a
            className={`nav-item nav-link ${
              activeTab === "description" ? "active" : ""
            }`}
            onClick={() => setActiveTab("description")}
          >
            Description
          </a>
          <a
            className={`nav-item nav-link ${
              activeTab === "additional" ? "active" : ""
            }`}
            onClick={() => setActiveTab("additional")}
          >
            Additional Information
          </a>
          <a
            className={`nav-item nav-link ${
              activeTab === "reviews" ? "active" : ""
            }`}
            onClick={() => setActiveTab("reviews")}
          >
            Reviews ({reviews?.length})
          </a>
        </div>
      </div>

      {/* ===== Tabs Content ===== */}
      <div className="tab-content">
        {activeTab === "description" && (
          <div className="shop-product__long-desc mb-30">
            <p>{description}</p>
          </div>
        )}

        {activeTab === "additional" && (
          <div className="shop-product__additional-info">
            <table className="shop-attributes">
              <tbody>
                <tr>
                  <th>{"Size"}</th>
                  <td>
                    <p>{additionalInfo?.sizes.join(", ")}</p>
                  </td>
                </tr>
                <tr>
                  <th>{"Color"}</th>
                  <td>
                    <p>{additionalInfo?.colors.join(", ")}</p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="shop-product__review">
            <h2 className="review-title mb-20">
              {reviews?.length} reviews for this product
            </h2>

            {reviews.map((rev, index) => (
              <div className="single-review" key={index}>
                <div className="single-review__image">
                  <img
                    src={rev.image}
                    className="img-fluid"
                    alt={rev.name}
                    loading="lazy"
                  />
                </div>
                <div className="single-review__content">
                  <div className="shop-product__rating">
                    <span className="product-rating">
                      {[...Array(5)].map((_, i) => (
                        <i
                          key={i}
                          className={
                            i < rev.rating
                              ? "active ion-android-star"
                              : "ion-android-star-outline"
                          }
                        />
                      ))}
                    </span>
                  </div>
                  <p className="username">
                    {rev.name} <span className="date">/ {rev.date}</span>
                  </p>
                  <p className="message">{rev.message}</p>
                </div>
              </div>
            ))}

            <h2 className="review-title mb-20">Add a review</h2>
            <p className="text-center">
              Your email address will not be published. Required fields are
              marked *
            </p>

            {/* ===== Review Form (Static) ===== */}
            <div className="lezada-form lezada-form--review">
              <form>
                <div className="row">
                  <div className="col-lg-6 mb-20">
                    <input type="text" placeholder="Name *" required />
                  </div>
                  <div className="col-lg-6 mb-20">
                    <input type="email" placeholder="Email *" required />
                  </div>
                  <div className="col-lg-12 mb-20">
                    <span className="rating-title mr-30">YOUR RATING</span>
                    <span className="product-rating">
                      {[...Array(5)].map((_, i) => (
                        <i
                          key={i}
                          className="active ion-android-star-outline"
                        />
                      ))}
                    </span>
                  </div>
                  <div className="col-lg-12 mb-20">
                    <textarea
                      cols={30}
                      rows={5}
                      placeholder="Your review *"
                      required
                    />
                  </div>
                  <div className="col-lg-12 text-center">
                    <button
                      type="submit"
                      className="lezada-button lezada-button--medium"
                    >
                      Submit
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductTabs;
