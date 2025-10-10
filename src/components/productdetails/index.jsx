import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Breadcrumb from "../productListing/breadcrumb";
import ProductTabs from "./productAdditionainfo";
import { supabase } from "../../supabaseClient";
import toast from "react-hot-toast";
import useCartStore from "../../globalStore/cartStore";

export default function ProductDetails() {
  //states
  const [product, setProduct] = useState([]);
  const [quantity, setquantity] = useState(1);
  const [selectedSize, setSize] = useState("")
  const [selectedColor, setColor] = useState("")
  const [btnDisable, setBtnDisable] = useState(false);

  const { cartData, fetchCart } =
    useCartStore();

  const breadcrumbItems = [
    { label: "HOME", link: "/" },
    { label: "PRODUCTS" },
    { label: "SHOP PRODUCTS", active: true },
  ];

  const { id } = useParams();

  useEffect(() => {
    if (id) {
      fetchProduct();
    }
  }, [id]);

  const fetchProduct = async () => {
    const { data, error } = await supabase
      .from("Products")
      .select("*")
      .eq("id", id)
      .single();

    setProduct(data);
  };

  //handle add to cart function
  const handleAddToCart = async () => {
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      toast.error("Please login to add items to cart.");
      return;
    }

    // Check if product already in cart
    const { data: existingCart, error: fetchError } = await supabase
      .from("Cart")
      .select("*")
      .eq("user_id", user.id)
      .eq("product_id", id)
      .maybeSingle();

    if (fetchError && fetchError.code !== "PGRST116") {
      console.error("Error checking cart:", fetchError);
      toast.error("Error adding to cart");
      return;
    }

    if (existingCart) {
      // Product exists → update quantity
      const { error: updateError } = await supabase
        .from("Cart")
        .update({
          quantity: existingCart.quantity + quantity,
          total: existingCart?.total + (quantity * product?.price)
        })
        .eq("id", existingCart.id);

      if (updateError) {
        toast.error("Failed to update cart");
      } else {
        toast.success("Cart updated");
      }
    } else {
      // Product not in cart → insert new
      const { data, error: insertError } = await supabase.from("Cart").insert([
        {
          user_id: user.id,
          product_id: id,
          product_name: product?.name,
          image: product?.images,
          variation: selectedSize && selectedColor && `size: ${selectedSize} color: ${selectedColor}` || "",
          price: product?.price,
          quantity: quantity,
          total: quantity * product?.price
        },
      ]);

      if (insertError) {
        console.error("Error adding to cart:", insertError);
        toast.error("Error adding to cart");
      } else {
        toast.success("Added to cart");
        fetchCart();
      }
    }
  };


  //handle add to wishlist funtion 

  const handleWishlist = async () => {
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      toast.error("Please login to add items to wishlist.");
      return;
    }

    // Check if product already in cart
    const { data: wishlist, error: fetchError } = await supabase
      .from("wishlist")
      .select("*")
      .eq("user_id", user.id)
      .eq("product_id", id)
      .maybeSingle();

    if (fetchError && fetchError.code !== "PGRST116") {
      console.error("Error checking wishlist:", fetchError);
      toast.error("Error adding to wishlist");
      return;
    }


    // Product not in cart → insert new
    const { data, error: insertError } = await supabase.from("wishlist").insert([
      {
        user_id: user.id,
        product_id: id,
        product_name: product?.name,
        image: product?.images,
        price: product?.price,
      },
    ]);

    if (insertError) {
      console.error("Error in wishlisting:", insertError);
      toast.error("Error in wishlisting");
    } else {
      toast.success("Wishlisted");
    }

  };

  //handle quantity chnage input 
  const handleInputChange = (e) => {
    const value = e.target.value;
    const number = value.replace(/\D/g, ""); // Remove non-numeric

    if (number === "") {
      setquantity("");
    } else {
      const num = Math.min(parseInt(number, 10), 1000);
      setquantity(num);
    }
  };

  return (
    <div>
      <Breadcrumb title={"Shop"} items={breadcrumbItems} />
      <div className="shop-page-wrapper mt-100 mb-100">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              {/*=======  shop product content  =======*/}
              <div className="shop-product">
                <div className="row pb-100">
                  <div className="col-lg-6 mb-md-70 mb-sm-70">
                    {/*=======  shop product big image gallery  =======*/}
                    <div className="shop-product__big-image-gallery-wrapper mb-30">
                      {/*=======  shop product gallery icons  =======*/}
                      <div className="single-product__floating-badges single-product__floating-badges--shop-product">
                        <span className="hot">hot</span>
                      </div>
                      <div className="shop-product-rightside-icons">
                        <span className="wishlist-icon">
                          <a
                            href="#"
                            data-tippy="Add to wishlist"
                            data-tippy-placement="left"
                            data-tippy-inertia="true"
                            data-tippy-animation="shift-away"
                            data-tippy-delay={50}
                            data-tippy-arrow="true"
                            data-tippy-theme="sharpborder"
                            onClick={handleWishlist}
                          >
                            <i className="ion-android-favorite-outline" />
                          </a>
                        </span>
                        <span className="enlarge-icon">
                          <a
                            className="btn-zoom-popup"
                            href="#"
                            data-tippy="Click to enlarge"
                            data-tippy-placement="left"
                            data-tippy-inertia="true"
                            data-tippy-animation="shift-away"
                            data-tippy-delay={50}
                            data-tippy-arrow="true"
                            data-tippy-theme="sharpborder"
                          >
                            <i className="ion-android-expand" />
                          </a>
                        </span>
                      </div>
                      {/*=======  End of shop product gallery icons  =======*/}
                      <div className="shop-product__big-image-gallery-slider">
                        {product?.images?.map((item, index) => (
                          <div className="single-image" key={index}>
                            <img
                              src={item} // ✅ This should be the image URL
                              className="img-fluid"
                              alt={`Product image ${index + 1}`}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                    {/*=======  End of shop product big image gallery  =======*/}
                    {/*=======  shop product small image gallery  =======*/}
                    <div className="shop-product__small-image-gallery-wrapper">
                      <div className="shop-product__small-image-gallery-slider">
                        {product?.images?.map((item, index) => (
                          <div className="single-image" key={index}>
                            <img
                              src={item} // ✅ This should be the image URL
                              className="img-fluid"
                              alt={`Product image ${index + 1}`}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                    {/*=======  End of shop product small image gallery  =======*/}
                  </div>
                  <div className="col-lg-6">
                    {/*=======  shop product description  =======*/}
                    <div className="shop-product__description">
                      {/*=======  shop product rating  =======*/}
                      <div className="shop-product__rating mb-15">
                        <span className="product-rating">
                          <i className="active ion-android-star" />
                          <i className="active ion-android-star" />
                          <i className="active ion-android-star" />
                          <i className="active ion-android-star" />
                          <i className="ion-android-star-outline" />
                        </span>
                        <span className="review-link ml-20">
                          <a href="#">(3 customer reviews)</a>
                        </span>
                      </div>
                      {/*=======  End of shop product rating  =======*/}
                      {/*=======  shop product title  =======*/}
                      <div className="shop-product__title mb-15">
                        <h2>{product?.name}</h2>
                      </div>
                      {/*=======  End of shop product title  =======*/}
                      {/*=======  shop product price  =======*/}
                      <div className="shop-product__price mb-30">
                        <span className="main-price discounted">$160.00</span>
                        <span className="discounted-price">
                          ${product?.price}
                        </span>
                      </div>
                      {/*=======  End of shop product price  =======*/}
                      {/*=======  shop product short description  =======*/}
                      <div className="shop-product__short-desc mb-50">
                        {product?.description}
                      </div>
                      {/*=======  End of shop product short description  =======*/}
                      {/*=======  shop product size block  =======*/}
                      <div className="shop-product__block shop-product__block--size mb-20">
                        <div className="shop-product__block__title">Size: </div>
                        <div className="shop-product__block__value">
                          <div className="shop-product-size-list">
                            <span className="single-size">
                              {/* {product?.sizes?.join(" ")} */}
                              {product?.sizes &&
                                <ul className="single-filter-widget--list single-filter-widget--list--color font-semibold">
                                  {product?.sizes?.map((size, index) => (
                                    <li
                                      key={index}
                                      className="mb-0 pt-0 pb-0 mr-10"
                                    >
                                      <button
                                        onClick={() => setSize(size)}
                                      >
                                        <span
                                          className={`inline-block w-6 h-6 rounded-full 
    ${selectedSize === size ? 'border-2 ring-2 ring-offset-2 ring-black' : ''}`}
                                        >
                                          {size}
                                        </span>
                                      </button>
                                    </li>
                                  ))}
                                </ul>
                              }
                            </span>
                          </div>
                        </div>
                      </div>
                      {/*=======  End of shop product size block  =======*/}
                      {/*=======  shop product color block  =======*/}
                      <div className="shop-product__block shop-product__block--color mb-20">
                        <div className="shop-product__block__title">
                          Color:{" "}
                        </div>
                        <div className="shop-product__block__value">
                          <div className="shop-product-color-list">
                            <ul className="single-filter-widget--list single-filter-widget--list--color">
                              {product?.colors &&
                                <ul className="single-filter-widget--list single-filter-widget--list--color font-semibold">
                                  {product?.colors?.map((color, index) => (
                                    <li
                                      key={index}
                                      className="mb-0 pt-0 pb-0 mr-10"
                                    >
                                      <button
                                        onClick={() => setColor(color)}
                                      >
                                        <span
                                          // className={`color-picker ${color.toLowerCase()}`}
                                          className={`color-picker ${color.toLowerCase()} inline-block w-6 h-6 rounded-full border-2
            ${selectedColor === color ? ' ring-2 ring-offset-2 ring-black' : 'border-gray-300'}`}
                                        />
                                      </button>
                                    </li>
                                  ))}
                                </ul>
                              }
                            </ul>
                          </div>
                        </div>
                      </div>
                      {/*=======  End of shop product color block  =======*/}
                      {/*=======  shop product quantity block  =======*/}
                      <div className="shop-product__block shop-product__block--quantity mb-40">
                        <div className="shop-product__block__title">
                          Quantity:
                        </div>
                        <div className="shop-product__block__value">
                          <div className="pro-qty d-inline-block mx-0 pt-0">
                            <a
                              className="text-lg fw-bold"
                              onClick={() =>
                                setquantity((prev) =>
                                  Math.min((Number(prev) || 1) - 1, 1000)
                                )
                              }
                            >
                              -
                            </a>
                            <input
                              type="text"
                              value={quantity}
                              onChange={handleInputChange}
                              onBlur={() => {
                                if (quantity === "" || quantity < 1)
                                  setquantity(1);
                              }}
                            />
                            <a
                              className="text-lg fw-bold"
                              onClick={() =>
                                setquantity((prev) =>
                                  Math.min((Number(prev) || 1) + 1, 1000)
                                )
                              }
                            >
                              +
                            </a>
                          </div>
                        </div>
                      </div>
                      {/*=======  End of shop product quantity block  =======*/}
                      {/*=======  shop product buttons  =======*/}
                      <div className="shop-product__buttons mb-40">
                        <button
                          className="lezada-button lezada-button--medium"
                          onClick={handleAddToCart}
                        >
                          add to cart
                        </button>
                      </div>
                      {/*=======  End of shop product buttons  =======*/}
                      {/*=======  shop product brands  =======*/}
                      <div className="shop-product__brands mb-20">
                        <a href="#">
                          <img
                            src="assets/images/brands/brand-1.png"
                            className="img-fluid"
                            alt=""
                          />
                        </a>
                        <a href="#">
                          <img
                            src="assets/images/brands/brand-2.png"
                            className="img-fluid"
                            alt=""
                          />
                        </a>
                      </div>
                      {/*=======  End of shop product brands  =======*/}
                      {/*=======  other info table  =======*/}
                      <div className="quick-view-other-info pb-0">
                        <table>
                          <tbody>
                            <tr className="single-info">
                              <td className="quickview-title">SKU: </td>
                              <td className="quickview-value">12345</td>
                            </tr>
                            <tr className="single-info">
                              <td className="quickview-title">Categories: </td>
                              <td className="quickview-value">
                                <a href="#">Fashion</a>,<a href="#">Men</a>,
                                <a href="#">Sunglasses</a>
                              </td>
                            </tr>
                            <tr className="single-info">
                              <td className="quickview-title">Tags: </td>
                              <td className="quickview-value">
                                <a href="#">Fashion</a>,<a href="#">Men</a>
                              </td>
                            </tr>
                            <tr className="single-info">
                              <td className="quickview-title">Share on: </td>
                              <td className="quickview-value">
                                <ul className="quickview-social-icons">
                                  <li>
                                    <a href="#">
                                      <i className="fa fa-facebook" />
                                    </a>
                                  </li>
                                  <li>
                                    <a href="#">
                                      <i className="fa fa-twitter" />
                                    </a>
                                  </li>
                                  <li>
                                    <a href="#">
                                      <i className="fa fa-google-plus" />
                                    </a>
                                  </li>
                                  <li>
                                    <a href="#">
                                      <i className="fa fa-pinterest" />
                                    </a>
                                  </li>
                                </ul>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      {/*=======  End of other info table  =======*/}
                    </div>
                    ;{/*=======  End of shop product description  =======*/}
                  </div>
                  <ProductTabs
                    description={product?.description}
                    additionalInfo={product}
                    reviews={product?.reviews}
                  />
                </div>
              </div>
              {/*=======  End of shop product content  =======*/}
            </div>
          </div>
        </div>
      </div>
    </div >
  );
}
