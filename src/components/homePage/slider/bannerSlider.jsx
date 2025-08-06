// HeroSlider.jsx

import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const settings = {
    afterChange: (index) => setCurrentSlide(index),
    accessibility: true,
    adaptiveHeight: false,
    arrows: true,
    prevArrow: (
      <button className="slick-prev" aria-label="Previous" type="button">
        Previous
      </button>
    ),

    nextArrow: (
      <button className="slick-next" aria-label="Next" type="button">
        Next
      </button>
    ),
    autoplay: true, // Set to true if you want auto-slide
    autoplaySpeed: 4000,
    centerMode: true,
    centerPadding: "50px",
    cssEase: "ease",
    customPaging: function (i) {
      return <button type="button">{i + 1}</button>;
    },
    dots: true,
    dotsClass: "slick-dots",
    draggable: true,
    easing: "linear",
    edgeFriction: 0.35,
    fade: true,
    focusOnSelect: true,
    focusOnChange: true,
    infinite: true,
    initialSlide: 0,
    lazyLoad: "ondemand",
    mobileFirst: false,
    pauseOnHover: true,
    pauseOnFocus: true,
    pauseOnDotsHover: true,
    respondTo: "window",
    rows: 1,
    rtl: false,
    slide: "div", // default
    slidesPerRow: 1,
    slidesToShow: 3,
    slidesToScroll: 3,
    speed: 700,
    swipe: true,
    swipeToSlide: false,
    touchMove: true,
    touchThreshold: 5,
    useCSS: true,
    useTransform: true,
    variableWidth: false,
    vertical: false,
    verticalSwiping: false,
    waitForAnimate: true,
    zIndex: 1000,
  };

  const slides = [
    {
      img: "assets/images/revimages/furniture/slider-homepage6-img1.png",
      text: "Free delivery from $30",
      heading: "Innovative Design",
    },
    {
      img: "assets/images/revimages/furniture/slider-homepage6-img2.png",
      text: "Free delivery from $30",
      heading: "Beautiful Interior",
    },
    {
      img: "assets/images/revimages/furniture/slider-homepage6-img3.png",
      text: "Summers Sales $30",
      heading: "Beautiful Interior",
    },
  ];

  return (
    <Slider {...settings}>
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`slide-item ${
            index === currentSlide ? "active-slide" : ""
          }`}
          style={{ position: "relative" }}
        >
          <img
            src={slide.img}
            alt={`Slide ${index + 1}`}
            className="slide-image"
          />
          <div
            className="tp-caption tp-resizeme overlay-container"
            style={{
              position: "absolute",
              top: "6rem",
              left: "10rem",
              zIndex: 100,
              whiteSpace: "nowrap",
              fontSize: "16px",
              lineHeight: "42px",
              fontWeight: 400,
              color: "#333333",
              letterSpacing: "0px",
              fontFamily: "Work Sans",
              visibility: "visible",
            }}
          >
            <div className="overlay-block">
              <div className="overlay-box"></div>
              <p className="overlay-text">{slide.text}</p>
            </div>
            <div className="overlay-block">
              <div className="overlay-box"></div>
              <h2 className="overlay-heading">{slide.heading}</h2>
            </div>
            <button className="overlay-button Slider-button-alt Slider-button-alt revslider-button">
              Shop Now
            </button>
          </div>
        </div>
      ))}
    </Slider>
  );
};

export default HeroSlider;
