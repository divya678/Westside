import React, { useEffect, useState } from "react";
import Breadcrumb from "./breadcrumb";
import ShopHeader from "./shopheader";
import Sidebar from "./sidebar";
import ProductCard from "./productcontainer";
import { supabase } from "../../supabaseClient";
import { HashLoader } from "react-spinners";

export default function ProductListing() {
  const breadcrumbItems = [
    { label: "HOME", link: "/" },
    { label: "PRODUCTS", active: true },
  ];
  const [productData, setProductData] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true); // Start loading
      const { data, error } = await supabase.from("Products").select("*");

      if (error) {
        console.error("Error fetching products:", error);
      } else {
        setProductData(data);
      }

      setLoading(false); // Done loading
    };

    fetchData();
  }, []);


  const [viewType, setViewType] = React.useState("grid");
  return (
    <div>
      <>
        <Breadcrumb title="Shop" items={breadcrumbItems} />

        <div className="shop-page-wrapper">
          {/*=======  shop page header  =======*/}
          <ShopHeader />

          <div
            className="shop-advance-filter-area"
            id="shop-advance-filter-area"
          >
            <div className="shop-advance-filter-wrapper pt-50">
              <div className="container">
                <div className="row">
                  <div className="col-lg-2 col-md-4 col-sm-6 mb-50">
                    {/*=======  single advance filte  =======*/}
                    <div className="single-filter-widget">
                      <h2 className="single-filter-widget--title">Sort by</h2>
                      <ul className="single-filter-widget--list">
                        <li>
                          <a href="#">Default</a>
                        </li>
                        <li>
                          <a href="#">Popularity</a>
                        </li>
                        <li>
                          <a href="#">Average rating</a>
                        </li>
                        <li>
                          <a href="#">Newness</a>
                        </li>
                        <li>
                          <a href="#">Price: low to high</a>
                        </li>
                        <li>
                          <a href="#">Price: high to low</a>
                        </li>
                      </ul>
                    </div>
                    {/*=======  End of single advance filte  =======*/}
                  </div>
                  <div className="col-lg-2 col-md-4 col-sm-6 mb-50">
                    {/*=======  single advance filte  =======*/}
                    <div className="single-filter-widget">
                      <h2 className="single-filter-widget--title">
                        Categories
                      </h2>
                      <ul className="single-filter-widget--list single-filter-widget--list--category">
                        <li className="has-children">
                          <a href="shop-left-sidebar.html">Cosmetic </a>{" "}
                          <span className="quantity">5</span>
                          <ul>
                            <li>
                              <a href="shop-left-sidebar.html">For body</a>
                            </li>
                            <li>
                              <a href="shop-left-sidebar.html">Make up</a>
                            </li>
                            <li>
                              <a href="shop-left-sidebar.html">New</a>
                            </li>
                            <li>
                              <a href="shop-left-sidebar.html">Perfumes</a>
                            </li>
                          </ul>
                        </li>
                        <li className="has-children">
                          <a href="shop-left-sidebar.html">Furniture </a>{" "}
                          <span className="quantity">23</span>
                          <ul>
                            <li>
                              <a href="shop-left-sidebar.html">Sofas</a>
                            </li>
                            <li>
                              <a href="shop-left-sidebar.html">Armchairs</a>
                            </li>
                            <li>
                              <a href="shop-left-sidebar.html">Desk Chairs</a>
                            </li>
                            <li>
                              <a href="shop-left-sidebar.html">Dining Chairs</a>
                            </li>
                          </ul>
                        </li>
                        <li>
                          <a href="shop-left-sidebar.html">Watches </a>{" "}
                          <span className="quantity">12</span>
                        </li>
                      </ul>
                    </div>
                    {/*=======  End of single advance filte  =======*/}
                  </div>
                  <div className="col-lg-2 col-md-4 col-sm-6 mb-50">
                    {/*=======  single advance filte  =======*/}
                    <div className="single-filter-widget">
                      <h2 className="single-filter-widget--title">
                        Price filter
                      </h2>
                      <ul className="single-filter-widget--list">
                        <li>
                          <a href="#">All</a>
                        </li>
                        <li>
                          <a href="#">$0.00 - $70.00</a>
                        </li>
                        <li>
                          <a href="#">$70.00 - $140.00</a>
                        </li>
                        <li>
                          <a href="#">$140.00 - $210.00</a>
                        </li>
                        <li>
                          <a href="#">$210.00 - $280.00</a>
                        </li>
                        <li>
                          <a href="#">$280.00 - $350.00</a>
                        </li>
                      </ul>
                    </div>
                    {/*=======  End of single advance filte  =======*/}
                  </div>
                  <div className="col-lg-2 col-md-4 col-sm-6 mb-50">
                    {/*=======  single advance filte  =======*/}
                    <div className="single-filter-widget">
                      <h2 className="single-filter-widget--title">Color</h2>
                      <ul className="single-filter-widget--list single-filter-widget--list--color">
                        <li>
                          <a
                            className="active"
                            href="#"
                            data-tippy="Black"
                            data-tippy-inertia="true"
                            data-tippy-animation="shift-away"
                            data-tippy-delay={50}
                            data-tippy-arrow="true"
                            data-tippy-theme="sharpborder"
                          >
                            <span className="color-picker black" />
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            data-tippy="Blue"
                            data-tippy-inertia="true"
                            data-tippy-animation="shift-away"
                            data-tippy-delay={50}
                            data-tippy-arrow="true"
                            data-tippy-theme="sharpborder"
                          >
                            <span className="color-picker blue" />
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            data-tippy="Brown"
                            data-tippy-inertia="true"
                            data-tippy-animation="shift-away"
                            data-tippy-delay={50}
                            data-tippy-arrow="true"
                            data-tippy-theme="sharpborder"
                          >
                            <span className="color-picker brown" />
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            data-tippy="Gold"
                            data-tippy-inertia="true"
                            data-tippy-animation="shift-away"
                            data-tippy-delay={50}
                            data-tippy-arrow="true"
                            data-tippy-theme="sharpborder"
                          >
                            <span className="color-picker gold" />
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            data-tippy="Green Coral"
                            data-tippy-inertia="true"
                            data-tippy-animation="shift-away"
                            data-tippy-delay={50}
                            data-tippy-arrow="true"
                            data-tippy-theme="sharpborder"
                          >
                            <span className="color-picker green-coral" />
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            data-tippy="Grey"
                            data-tippy-inertia="true"
                            data-tippy-animation="shift-away"
                            data-tippy-delay={50}
                            data-tippy-arrow="true"
                            data-tippy-theme="sharpborder"
                          >
                            <span className="color-picker grey" />
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            data-tippy="Oak"
                            data-tippy-inertia="true"
                            data-tippy-animation="shift-away"
                            data-tippy-delay={50}
                            data-tippy-arrow="true"
                            data-tippy-theme="sharpborder"
                          >
                            <span className="color-picker oak" />
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            data-tippy="Pink"
                            data-tippy-inertia="true"
                            data-tippy-animation="shift-away"
                            data-tippy-delay={50}
                            data-tippy-arrow="true"
                            data-tippy-theme="sharpborder"
                          >
                            <span className="color-picker pink" />
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            data-tippy="Silver"
                            data-tippy-inertia="true"
                            data-tippy-animation="shift-away"
                            data-tippy-delay={50}
                            data-tippy-arrow="true"
                            data-tippy-theme="sharpborder"
                          >
                            <span className="color-picker silver" />
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            data-tippy="White"
                            data-tippy-inertia="true"
                            data-tippy-animation="shift-away"
                            data-tippy-delay={50}
                            data-tippy-arrow="true"
                            data-tippy-theme="sharpborder"
                          >
                            <span className="color-picker white" />
                          </a>
                        </li>
                      </ul>
                    </div>
                    {/*=======  End of single advance filte  =======*/}
                  </div>
                  <div className="col-lg-2 col-md-4 col-sm-6 mb-50">
                    {/*=======  single advance filte  =======*/}
                    <div className="single-filter-widget">
                      <h2 className="single-filter-widget--title">Size</h2>
                      <ul className="single-filter-widget--list single-filter-widget--list--size">
                        <li>
                          <a href="#">L</a> <span className="quantity">5</span>
                        </li>
                        <li>
                          <a href="#">M</a> <span className="quantity">5</span>
                        </li>
                        <li>
                          <a href="#">S</a> <span className="quantity">5</span>
                        </li>
                        <li>
                          <a href="#">XS</a> <span className="quantity">5</span>
                        </li>
                      </ul>
                    </div>
                    {/*=======  End of single advance filte  =======*/}
                  </div>
                  <div className="col-lg-2 col-md-4 col-sm-6 mb-50">
                    {/*=======  single advance filte  =======*/}
                    <div className="single-filter-widget">
                      <h2 className="single-filter-widget--title">Brands</h2>
                      <ul className="single-filter-widget--list single-filter-widget--list--brand">
                        <li>
                          <a href="#">Alliop</a>{" "}
                          <span className="quantity">(12)</span>
                        </li>
                        <li>
                          <a href="#">Burberry</a>{" "}
                          <span className="quantity">(15)</span>
                        </li>
                        <li>
                          <a href="#">Catmen</a>{" "}
                          <span className="quantity">(13)</span>
                        </li>
                        <li>
                          <a href="#">Houdini</a>{" "}
                          <span className="quantity">(10)</span>
                        </li>
                        <li>
                          <a href="#">Love</a>{" "}
                          <span className="quantity">(70)</span>
                        </li>
                        <li>
                          <a href="#">Made</a>{" "}
                          <span className="quantity">(15)</span>
                        </li>
                      </ul>
                    </div>
                    {/*=======  End of single advance filte  =======*/}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/*=====  End of shop advance filter area  ======*/}
          {/*=============================================
		=            shop page content         =
		=============================================*/}
          <div className="shop-page-content mt-100 mb-100">
            <div className="container">
              <div className="row">
                <div className="col-lg-3 order-2 order-lg-1">
                  {/*=======  page sidebar  =======*/}
                  <Sidebar />
                  {/*=======  End of page sidebar  =======*/}
                </div>
                <div className="col-lg-9 order-1 order-lg-2 mb-md-80 mb-sm-80">
                  <div className="row product-isotope shop-product-wrap four-column">
                    {loading ? <div className='flex items-center justify-center my-[20%] mx-auto '><HashLoader color="#fce6ff" size={60} /></div> :
                      productData?.map((product, index) => (
                        <ProductCard
                          data={product}
                          key={index}
                          viewType={viewType}
                        />
                      ))}
                  </div>
                  <div className="row">
                    <div className="col-lg-12 text-center mt-30">
                      <a
                        className="lezada-button lezada-button--medium lezada-button--icon--left"
                        href="#"
                      >
                        <i className="ion-android-add" /> MORE
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/*=====  End of shop page content  ======*/}
        </div>
      </>
    </div>
  );
}
