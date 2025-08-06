import React from 'react'

export default function About() {
  return (
    <div className="header-offcanvas about-overlay" id="about-overlay">
        <div className="overlay-close inactive" />
        <div className="overlay-content">
          {/*=======  close icon  =======*/}
          <span className="close-icon" id="about-close-icon">
            <a href="javascript:void(0)">
              <i className="ti-close" />
            </a>
          </span>
          {/*=======  End of close icon  =======*/}
          {/*=======  overlay content container  =======*/}
          <div className="overlay-content-container d-flex flex-column justify-content-between h-100">
            {/*=======  widget wrapper  =======*/}
            <div className="widget-wrapper">
              {/*=======  single widget  =======*/}
              <div className="single-widget">
                <h2 className="widget-title">About Us</h2>
                <p>At Lezada, we put a strong emphasis on simplicity, quality and usefulness of fashion products over other
                  factors. Our fashion items never get outdated. They are not short-lived as normal fashion clothes.</p>
              </div>
              {/*=======  End of single widget  =======*/}
            </div>
            {/*=======  End of widget wrapper  =======*/}
            {/*=======  contact widget  =======*/}
            <div className="contact-widget">
              <p className="email"><a href="mailto:contact@lezada.com">contact@lezada.com</a></p>
              <p className="phone">(+00) 123 567990</p>
              <div className="social-icons">
                <ul>
                  <li><a href="//www.twitter.com" data-tippy="Twitter" data-tippy-inertia="true" data-tippy-animation="shift-away" data-tippy-delay={50} data-tippy-arrow="true" target="_blank"><i className="fa fa-twitter" /></a></li>
                  <li><a href="//www.facebook.com" data-tippy="Facebook" data-tippy-inertia="true" data-tippy-animation="shift-away" data-tippy-delay={50} data-tippy-arrow="true" target="_blank"><i className="fa fa-facebook" /></a></li>
                  <li><a href="//www.instagram.com" data-tippy="Instagram" data-tippy-inertia="true" data-tippy-animation="shift-away" data-tippy-delay={50} data-tippy-arrow="true" target="_blank"><i className="fa fa-instagram" /></a></li>
                  <li><a href="//www.youtube.com" data-tippy="Youtube" data-tippy-inertia="true" data-tippy-animation="shift-away" data-tippy-delay={50} data-tippy-arrow="true" target="_blank"><i className="fa fa-youtube-play" /></a></li>
                </ul>
              </div>
            </div>
            {/*=======  End of contact widget  =======*/}
          </div>
          {/*=======  End of overlay content container  =======*/}
        </div>
      </div>
  )
}
