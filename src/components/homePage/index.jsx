import React from "react";
import HeroSlider from "./slider/bannerSlider";
import "./home.css";
import "../../assets/css/plugins.css";
import TestimonialSlider from "./slider/testimonialSlider";
import DealOfTheDayTimer from "./dealoftheDay";
import SingleProduct from "./productCarousel";

const HomePage = () => {
  const products = [
    {
      name: "Wooden Round Table",
      link: "product-details",
      image1: "assets/images/products/furniture-1-1-600x800.jpg",
      image2: "assets/images/products/furniture-1-2-600x800.jpg",
      price: "400.00",
      discountedPrice: "380.00",
      discount: 15,
    },
      {
      name: "Sofa with Cushion",
      link: "product-details",
      image1: "assets/images/products/furniture-2-1-600x800.jpg",
      image2: "assets/images/products/furniture-2-2-600x800.jpg",
      price: "85.00",
      discountedPrice: "",
      discount: "",
    },
      {
      name: "Green Coutch",
      link: "product-details",
      image1: "assets/images/products/furniture-3-1-600x800.jpg",
      image2: "assets/images/products/furniture-3-2-600x800.jpg",
      price: "400.00",
      discountedPrice: "380.00",
      discount: 25,
    },
      {
      name: "Wooden Tool Table",
      link: "product-details",
      image1: "assets/images/products/furniture-4-1-600x800.jpg",
      image2: "assets/images/products/furniture-4-2-600x800.jpg",
      price: "400.00",
      discountedPrice: "380.00",
      discount: 15,
    },
      {
      name: "Candle Holder",
      link: "product-details",
      image1: "assets/images/products/furniture-5-1-600x800.jpg",
      image2: "assets/images/products/furniture-5-2-600x800.jpg",
      price: "400.00",
      discountedPrice: null,
      discount: null,
    },
      {
      name: "Wooden Round Table",
      link: "product-details",
      image1: "assets/images/products/furniture-6-1-600x800.jpg",
      image2: "assets/images/products/furniture-6-1-600x800.jpg",
      price: "400.00",
      discountedPrice: "380.00",
      discount: 15,
    },
      {
      name: "Sofa with Cushion",
      link: "product-details",
      image1: "assets/images/products/furniture-7-1-600x800.jpg",
      image2: "assets/images/products/furniture-7-2-600x800.jpg",
      price: "400.00",
      discountedPrice: "380.00",
      discount: 15,
    },
      {
      name: "Wooden Round Table",
      link: "product-details",
      image1: "assets/images/products/furniture-8-1-600x800.jpg",
      image2: "assets/images/products/furniture-8-1-600x800.jpg",
      price: "400.00",
      discountedPrice: "",
      discount: null,
    },
    // Add more products here as needed
  ];
  return (
    <>
      <div className="slider-area mb-30">
        <div className="container wide">
          <div className="row">
            <div className="col-lg-12">
              <div
                id="rev_slider_4_1_wrapper"
                className="rev_slider_wrapper fullwidthbanner-container"
                data-alias="homepage-6"
                data-source="gallery"
              >
                {/* START REVOLUTION SLIDER 5.4.7 auto mode */}
                <div
                  id="rev_slider_4_1"
                  className="rev_slider fullwidthabanner"
                  data-version="5.4.7"
                >
                  <HeroSlider />
                  <div
                    className="tp-bannertimer tp-bottom"
                    style={{ visibility: "hidden !important" }}
                  />
                </div>
              </div>
              {/* END REVOLUTION SLIDER */}
            </div>
          </div>
        </div>
      </div>
      {/*=====  End of slider area  ======*/}
      {/*=============================================
	=            hover banner area         =
	=============================================*/}
      <div className="hover-banner-area mb-65 mb-md-45 mb-sm-45">
        <div className="container wide">
          <div className="row">
            <div className="col-md-4 mb-30">
              {/*=======  single category  =======*/}
              <div className="single-category single-category--three">
                {/*=======  single category image  =======*/}
                <div className="single-category__image single-category__image--three single-category__image--three--creativehome single-category__image--three--banner">
                  <img
                    src="assets/images/banners/banner-1.jpg"
                    className="img-fluid"
                    alt=""
                  />
                </div>
                {/*=======  single category content  =======*/}
                <div className="single-category__content single-category__content--three single-category__content--three--creativehome  single-category__content--three--banner mt-25 mb-25">
                  <div className="title">
                    <p>
                      <a href="products">
                        Wooden <span>Chair</span>
                      </a>
                    </p>
                    <a href="products">Shop Now</a>
                  </div>
                </div>
                {/*=======  End of single category content  =======*/}
                {/*=======  End of single category image  =======*/}
                {/*=======  banner-link  =======*/}
                <a href="products" className="banner-link" />
                {/*=======  End of banner-link  =======*/}
              </div>
              {/*=======  End of single category  =======*/}
            </div>
            <div className="col-md-4 mb-30">
              {/*=======  single category  =======*/}
              <div className="single-category single-category--three">
                {/*=======  single category image  =======*/}
                <div className="single-category__image single-category__image--three single-category__image--three--creativehome single-category__image--three--banner">
                  <img
                    src="assets/images/banners/banner-2.jpg"
                    className="img-fluid"
                    alt=""
                  />
                </div>
                {/*=======  single category content  =======*/}
                <div className="single-category__content single-category__content--three single-category__content--three--creativehome  single-category__content--three--banner mt-25 mb-25">
                  <div className="title">
                    <p>
                      <a href="products">
                        Thumbler <span>Alarm Clock</span>
                      </a>
                    </p>
                    <a href="products">Shop Now</a>
                  </div>
                </div>
                {/*=======  End of single category content  =======*/}
                {/*=======  End of single category image  =======*/}
                {/*=======  banner-link  =======*/}
                <a href="products" className="banner-link" />
                {/*=======  End of banner-link  =======*/}
              </div>
              {/*=======  End of single category  =======*/}
            </div>
            <div className="col-md-4 mb-30">
              {/*=======  single category  =======*/}
              <div className="single-category single-category--three">
                {/*=======  single category image  =======*/}
                <div className="single-category__image single-category__image--three single-category__image--three--creativehome single-category__image--three--banner">
                  <img
                    src="assets/images/banners/banner-3.jpg"
                    className="img-fluid"
                    alt=""
                  />
                </div>
                {/*=======  single category content  =======*/}
                <div className="single-category__content single-category__content--three single-category__content--three--creativehome  single-category__content--three--banner mt-25 mb-25">
                  <div className="title">
                    <p>
                      <a href="products">
                        Home <span>Decoration</span>
                      </a>
                    </p>
                    <a href="products">Shop Now</a>
                  </div>
                </div>
                {/*=======  End of single category content  =======*/}
                {/*=======  End of single category image  =======*/}
                {/*=======  banner-link  =======*/}
                <a href="products" className="banner-link" />
                {/*=======  End of banner-link  =======*/}
              </div>
              {/*=======  End of single category  =======*/}
            </div>
          </div>
        </div>
      </div>
      {/*=====  End of hover banner area  ======*/}
      {/*=============================================
	=            section title  container      =
	=============================================*/}
      <div className="section-title-container mb-70 mb-md-50 mb-sm-50">
        <div className="container">
          <div className="row mb-75"></div>
          <div className="row">
            <div className="col-lg-12">
              {/*=======  section title  =======*/}
              <div className="section-title section-title--one text-center">
                <h1>Clever &amp; unique ideas</h1>
              </div>
              {/*=======  End of section title  =======*/}
            </div>
          </div>
        </div>
      </div>
      {/*=====  End of section title container ======*/}
      {/*=============================================
    =            product carousel container         =
    =============================================*/}
      <div className="product-carousel-container mb-50 mb-md-30 mb-sm-30">
        <div className="container">
          <div className="row">
            {products.map((product, index) => (
              <SingleProduct key={index} product={product} />
            ))}
          </div>
        </div>
      </div>
      {/*=====  End of product carousel container  ======*/}
      {/*=============================================
    =            countdowntimer area         =
    =============================================*/}
      <div className="countdown-timer-area mb-100 mb-md-80 mb-sm-80 countdown-background countdown-bg-4 pt-30 pb-30">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="row align-items-center">
                <div className="col-lg-4 col-xl-5">
                  <div className="countdown-image text-center">
                    <img
                      src="assets/images/countdown/countdown-4.png"
                      className="img-fluid"
                      alt=""
                    />
                  </div>
                </div>

                <div className=" col-12 col-xl-7 col-lg-8">
                  <div className="countdown-wrapper text-center">
                    <h3>Deal of the day</h3>

                    <div
                      className="deal-countdown"
                      data-countdown="2023/01/01"
                    />
                    <DealOfTheDayTimer />
                    <a
                      href="products"
                      className="lezada-button lezada-button--medium lezada-button--icon--left"
                    >
                      <i className="icon-left ion-ios-cart" /> Only $39
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/*=====  End of countdowntimer area  ======*/}
      {/*=============================================
	=            section title  container      =
	=============================================*/}
      <div className="section-title-container mb-50 mb-md-30 mb-sm-30">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              {/*=======  section title  =======*/}
              <div className="section-title section-title--one text-center">
                <h1>Testimonial</h1>
              </div>
              {/*=======  End of section title  =======*/}
            </div>
          </div>
        </div>
      </div>
      {/*=====  End of section title container ======*/}
      {/*=============================================
    =            multi item testimonial area        =
    =============================================*/}
      <TestimonialSlider />
      {/*=====  End of multi item testimonial area ======*/}
    </>
  );
};

export default HomePage;
