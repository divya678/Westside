import React, { useState } from "react";
import { Link } from "react-router-dom";


export default function Sidebar() {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Search query:", query);
    // Trigger actual search logic
  };

  const handleFilterClick = () => {
    console.log("Apply price filter");
    // Filter logic goes here
  };

  const products = [
    {
      name: "Wooden Table",
      image: "/assets/images/products/product-furniture-2-100x100.jpg",
      price: "$220.00",
      oldPrice: "$270.00",
      rating: 3,
    },
    {
      name: "Sofa with cushion",
      image: "/assets/images/products/product-furniture-11-100x100.jpg",
      price: "$600.00",
      oldPrice: "$660.00",
      rating: 5,
    },
    {
      name: "High waist trousers",
      image: "/assets/images/products/soccer-4-100x100.jpg",
      price: "$33.00",
      oldPrice: "$36.00",
      rating: 4,
    },
  ];

  const categories = [
    {
      name: "Cosmetic",
      count: 5,
      subcategories: ["For body", "Make up", "New", "Perfumes"],
    },
    {
      name: "Furniture",
      count: 23,
      subcategories: ["Sofas", "Armchairs", "Desk Chairs", "Dining Chairs"],
    },
    { name: "Watches", count: 12 },
    { name: "Bags", count: 22 },
    { name: "Uncategorized", count: 14 },
  ];

  const tags = [
    "bags",
    "chair",
    "clock",
    "cosmetic",
    "fashion",
    "furniture",
    "holder",
    "mask",
    "men",
    "oil",
  ];
  return (
    <div>
      <div className="single-sidebar-widget mb-40">
        <div className="search-widget">
          <form onSubmit={handleSearch}>
            <input
              type="search"
              placeholder="Search products ..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit">
              <i className="ion-android-search" />
            </button>
          </form>
        </div>
      </div>
      <div className="single-sidebar-widget mb-40">
        <h2 className="single-sidebar-widget--title">Categories</h2>
        <ul className="single-sidebar-widget--list single-sidebar-widget--list--category">
          {categories.map((cat, idx) => (
            <li key={idx} className={cat.subcategories ? "has-children" : ""}>
              <Link to="/products">{cat.name}</Link>
              <span className="quantity">{cat.count}</span>
              {cat.subcategories && (
                <ul>
                  {cat.subcategories.map((sub, i) => (
                    <li key={i}>
                      <Link to="/products">{sub}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
      <div className="single-sidebar-widget mb-40">
        <h2 className="single-sidebar-widget--title">Filters</h2>
        <div className="sidebar-price">
          {/* Replace with a real range slider if needed */}
          <div id="price-range" />
          <div className="output-wrapper mt-20">
            <input
              type="text"
              className="price-amount"
              readOnly
              value="$0 - $1000"
            />
            <button className="price-range-button" onClick={handleFilterClick}>
              <i className="ion-android-funnel" /> Filter
            </button>
          </div>
        </div>
      </div>
      <div className="single-sidebar-widget mb-40">
        <h2 className="single-sidebar-widget--title">Popular products</h2>
        <div className="widget-product-wrapper">
          {products.map((product, idx) => (
            <div key={idx} className="single-widget-product-wrapper">
              <div className="single-widget-product">
                <div className="single-widget-product__image">
                  <Link to="/product-details">
                    <img
                      src={product.image}
                      className="img-fluid"
                      alt={product.name}
                    />
                  </Link>
                </div>
                <div className="single-widget-product__content">
                  <div className="single-widget-product__content__top">
                    <h3 className="product-title">
                      <Link to="/product-details">{product.name}</Link>
                    </h3>
                    <div className="price">
                      <span className="main-price discounted">
                        {product.oldPrice}
                      </span>
                      <span className="discounted-price">{product.price}</span>
                    </div>
                    <div className="rating">
                      {[...Array(5)].map((_, i) => (
                        <i
                          key={i}
                          className={
                            i < product.rating
                              ? "ion-android-star"
                              : "ion-android-star-outline"
                          }
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="single-sidebar-widget">
        <h2 className="single-sidebar-widget--title">Tags</h2>
        <div className="tag-container">
          {tags.map((tag, idx) => (
            <Link key={idx} to={`/tags/${tag}`}>
              {tag}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
