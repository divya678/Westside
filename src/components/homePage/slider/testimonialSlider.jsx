import React from 'react';
import Slider from 'react-slick';

const TestimonialSlider = () => {
  const settings = {
    slidesToShow: 3,
    arrows: true,
    autoplay: false,
    autoplaySpeed: 5000,
    speed: 1000,
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />,
    responsive: [
      { breakpoint: 1501, settings: { slidesToShow: 3 } },
      { breakpoint: 1199, settings: { slidesToShow: 3 } },
      { breakpoint: 991, settings: { slidesToShow: 2, arrows: false } },
      { breakpoint: 767, settings: { slidesToShow: 1, arrows: false } },
      { breakpoint: 575, settings: { slidesToShow: 1, arrows: false } },
      { breakpoint: 479, settings: { slidesToShow: 1, arrows: false } }
    ]
  };

  return (
    <div className="lezada-testimonial multi-item-testimonial-area mb-100 mb-md-80 mb-sm-80">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <Slider
              {...settings}
              className="lezada-slick-slider multi-testimonial-slider-container"
            >
              {testimonials.map((item, index) => (
                <div className="col px-3" key={index}>
                  <div className="testimonial-item multi-testimonial-single-item">
                    <div className="multi-testimonial-single-item__text">
                      {item.text}
                    </div>
                    <div className="multi-testimonial-single-item__author-info">
                      <div className="image">
                        <img
                          src={item.image}
                          className="img-fluid"
                          alt=""
                        />
                      </div>
                      <div className="content">
                        <p className="name">{item.name}</p>
                        <span className="designation">{item.designation}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </div>
  );
};

// Custom Arrows
const CustomPrevArrow = (props) => (
  <button {...props} className="slick-prev">
    <i className="ti-angle-left" />
  </button>
);

const CustomNextArrow = (props) => (
  <button {...props} className="slick-next">
    <i className="ti-angle-right" />
  </button>
);

// Testimonials Data
const testimonials = [
  {
    text: 'I can say your dedication is second to none. I like the fact that you are strongly proud of your work in every way.',
    image: 'assets/images/testimonial/testimonial-1-80x80.png',
    name: 'Sally Ramsey',
    designation: '/ Reporter',
  },
  {
    text: 'This has already been my fifth-time purchasing their theme. I have been highly satisfied with their work.',
    image: 'assets/images/testimonial/testimonial-2-80x80.jpg',
    name: 'Lois Thompson',
    designation: '/ Actor',
  },
  {
    text: "There's nothing would satisfy me much more than a worry-free clean and responsive theme for my high-traffic site.",
    image: 'assets/images/testimonial/testimonial-3-80x80.jpg',
    name: 'Florence Pittman',
    designation: '/ Model',
  },
  {
    text: 'Five-star for good customer support. They have the ability to resolve any issue in less than the time for a coffee cup.',
    image: 'assets/images/testimonial/testimonial-4-80x80.jpg',
    name: 'Anais Coulon',
    designation: '/ Model',
  }
];

export default TestimonialSlider;
