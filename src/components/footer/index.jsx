import React from "react";

export default function Footer() {
  return (
    <div className="footer-container footer-one pt-100 pb-50">
      <div className="container wide">
        <div className="row">
          <div className="col footer-single-widget">
            {/*=======  copyright text  =======*/}
            {/*=======  logo  =======*/}
            <div className="logo">
              <img src="assets/images/logo.png" className="img-fluid" alt="" />
            </div>
            {/*=======  End of logo  =======*/}
            {/*=======  copyright text  =======*/}
            <div className="copyright-text">
              <p>
                {" "}
                © lezada. <span>All Rights Reserved</span>
              </p>
            </div>
            {/*=======  End of copyright text  =======*/}
            {/*=======  End of copyright text  =======*/}
          </div>
          <div className="col footer-single-widget">
            {/*=======  single widget  =======*/}
            <h5 className="widget-title">ABOUT</h5>
            {/*=======  footer navigation container  =======*/}
            <div className="footer-nav-container">
              <nav>
                <ul>
                  <li>
                    <a href="#">About us</a>
                  </li>
                  <li>
                    <a href="#">Store location</a>
                  </li>
                  <li>
                    <a href="#">Contact</a>
                  </li>
                  <li>
                    <a href="#">Orders tracking</a>
                  </li>
                </ul>
              </nav>
            </div>
            {/*=======  End of footer navigation container  =======*/}
            {/*=======  single widget  =======*/}
          </div>
          <div className="col footer-single-widget">
            {/*=======  single widget  =======*/}
            <h5 className="widget-title">USEFUL LINKS</h5>
            {/*=======  footer navigation container  =======*/}
            <div className="footer-nav-container">
              <nav>
                <ul>
                  <li>
                    <a href="#">Returns</a>
                  </li>
                  <li>
                    <a href="#">Support Policy</a>
                  </li>
                  <li>
                    <a href="#">Size guide</a>
                  </li>
                  <li>
                    <a href="#">FAQs</a>
                  </li>
                </ul>
              </nav>
            </div>
            {/*=======  End of footer navigation container  =======*/}
            {/*=======  single widget  =======*/}
          </div>
          <div className="col footer-single-widget">
            {/*=======  single widget  =======*/}
            <h5 className="widget-title">FOLLOW US ON</h5>
            {/*=======  footer navigation container  =======*/}
            <div className="footer-nav-container footer-social-links">
              <nav>
                <ul>
                  <li>
                    <a href="//twitter.com">
                      <i className="fab fa-twitter" /> Twitter
                    </a>
                  </li>
                  <li>
                    <a href="//facebook.com">
                      {" "}
                      <i className="fab fa-facebook" /> Facebook
                    </a>
                  </li>
                  <li>
                    <a href="//instagram.com">
                      <i className="fab fa-instagram" /> Instagram
                    </a>
                  </li>
                  <li>
                    <a href="//youtube.com">
                      {" "}
                      <i className="fab fa-youtube" /> Youtube
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
            {/*=======  End of footer navigation container  =======*/}
            {/*=======  single widget  =======*/}
          </div>
          <div className="col footer-single-widget">
            {/*=======  single widget  =======*/}
            <div className="footer-subscription-widget">
              <h2 className="footer-subscription-title">Subscribe.</h2>
              <p className="subscription-subtitle">
                Subscribe to our newsletter to receive news on update.
              </p>
              {/*=======  subscription form  =======*/}
              <div className="subscription-form">
                <form id="mc-form" className="mc-form">
                  <input
                    type="email"
                    placeholder="Your email address"
                    required=""
                  />
                  <button type="submit">
                    <i className="ion-ios-arrow-thin-right" />
                  </button>
                </form>
              </div>
              {/*=======  End of subscription form  =======*/}
              {/* mailchimp-alerts Start */}
              <div className="mailchimp-alerts">
                <div className="mailchimp-submitting" />
                {/* mailchimp-submitting end */}
                <div className="mailchimp-success" />
                {/* mailchimp-success end */}
                <div className="mailchimp-error" />
                {/* mailchimp-error end */}
              </div>
              {/* mailchimp-alerts end */}
            </div>
            {/*=======  End of single widget  =======*/}
          </div>
        </div>
      </div>
    </div>
    // <div className="footer footer--four footer--four--creativehome pt-90 pb-100 no-bg">
    //   <div className="container">
    //     <div className="row">
    //       <div className="col-lg-12 col-md-12 footer-single-widget text-center">
    //         {/*=======  footer navigation  =======*/}
    //         <div className="footer-nav-container footer-nav-container--horizontal mb-40">
    //           <nav>
    //             <ul>
    //               <li>
    //                 <a href="#">ABOUT US</a>
    //               </li>
    //               <li>
    //                 <a href="#">STORE LOCATION</a>
    //               </li>
    //               <li>
    //                 <a href="#">CONTACT</a>
    //               </li>
    //               <li>
    //                 <a href="#">SUPPORT</a>
    //               </li>
    //               <li>
    //                 <a href="#">POLICY</a>
    //               </li>
    //               <li>
    //                 <a href="#">FAQS</a>
    //               </li>
    //             </ul>
    //           </nav>
    //         </div>
    //         {/*=======  End of footer navigation  =======*/}
    //         {/*=======  social icons  =======*/}
    //         <div className="social-icons--footer mb-40">
    //           <ul>
    //             <li>
    //               <a
    //                 href="//www.twitter.com"
    //                 data-tippy="Twitter"
    //                 data-tippy-inertia="true"
    //                 data-tippy-animation="shift-away"
    //                 data-tippy-delay={50}
    //                 data-tippy-arrow="true"
    //                 target="_blank"
    //               >
    //                 <i className="fab fa-twitter" />
    //               </a>
    //             </li>
    //             <li>
    //               <a
    //                 href="//www.facebook.com"
    //                 data-tippy="Facebook"
    //                 data-tippy-inertia="true"
    //                 data-tippy-animation="shift-away"
    //                 data-tippy-delay={50}
    //                 data-tippy-arrow="true"
    //                 target="_blank"
    //               >
    //                 <i className="fab fa-facebook" />
    //               </a>
    //             </li>
    //             <li>
    //               <a
    //                 href="//www.instagram.com"
    //                 data-tippy="Instagram"
    //                 data-tippy-inertia="true"
    //                 data-tippy-animation="shift-away"
    //                 data-tippy-delay={50}
    //                 data-tippy-arrow="true"
    //                 target="_blank"
    //               >
    //                 <i className="fab fa-instagram" />
    //               </a>
    //             </li>
    //             <li>
    //               <a
    //                 href="//www.youtube.com"
    //                 data-tippy="Youtube"
    //                 data-tippy-inertia="true"
    //                 data-tippy-animation="shift-away"
    //                 data-tippy-delay={50}
    //                 data-tippy-arrow="true"
    //                 target="_blank"
    //               >
    //                 <i className="fab fa-youtube" />
    //               </a>
    //             </li>
    //           </ul>
    //         </div>
    //         {/*=======  End of social icons  =======*/}
    //         {/*=======  copyright text  =======*/}
    //         <div className="footer__copyright-text">
    //           <p>
    //             © lezada. All Rights Reserved | <span>(+00) 123 567990</span> |
    //             contact@lezada.com
    //           </p>
    //         </div>
    //         {/*=======  End of copyright text  =======*/}
    //       </div>
    //     </div>
    //   </div>
    // </div>
  );
}
