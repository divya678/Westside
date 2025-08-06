import React from 'react';

const CategoryCard = ({ imageSrc, colClass }) => (
  <div className={`grid-item ${colClass}`}>
    <div className="single-category single-category--three">
      <div className="single-category__image single-category__image--three single-category__image--three--creativehome">
        <img src={imageSrc} className="img-fluid" alt="Category" />
      </div>
      <div className="single-category__content single-category__content--three single-category__content--three--creativehome mt-25 mb-25">
        <div className="title">
          <p><a href="shop-left-sidebar.html">New Arrivals</a></p>
          <a href="shop-left-sidebar.html">+ Shop Now</a>
        </div>
      </div>
      <a href="shop-left-sidebar.html" className="banner-link" />
    </div>
  </div>
);

const categoryData = [
  { imageSrc: 'assets/images/creative-home/bg-banner-new-01.jpg', colClass: 'col-lg-6' },
  { imageSrc: 'assets/images/creative-home/bg-banner-new-02.jpg', colClass: 'col-lg-6' },
  { imageSrc: 'assets/images/creative-home/bg-banner-new-04.jpg', colClass: 'col-lg-3 grid-item--width2' },
  { imageSrc: 'assets/images/creative-home/bg-banner-new-05.jpg', colClass: 'col-lg-3 grid-item--width2' },
  { imageSrc: 'assets/images/creative-home/bg-banner-new-03.jpg', colClass: 'col-lg-6' },
  { imageSrc: 'assets/images/creative-home/bg-banner-new-06.jpg', colClass: 'col-lg-3 grid-item--width2' },
  { imageSrc: 'assets/images/creative-home/bg-banner-new-07.jpg', colClass: 'col-lg-6' },
  { imageSrc: 'assets/images/creative-home/bg-banner-new-08.jpg', colClass: 'col-lg-3 grid-item--width2' },
];

const DisplayPage = () => (
  <div className="homepage-content--creative mb-20">
    <div className="container wide">
      <div className="row masonry-category-layout masonry-category-layout--creativehome">
        {categoryData.map((item, index) => (
          <CategoryCard key={index} imageSrc={item.imageSrc} colClass={item.colClass} />
        ))}
      </div>
    </div>
  </div>
);

export default DisplayPage;
