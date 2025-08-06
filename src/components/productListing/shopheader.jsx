import React, { useState } from "react";

const ShopHeader = () => {
  const [activeFilter, setActiveFilter] = useState("*");
  const [gridView, setGridView] = useState("four-column");
  const [sortOrder, setSortOrder] = useState("default");

  const productFilters = [
    { label: "All", value: "*" },
    { label: "Top Products", value: "top" },
    { label: "Featured Products", value: "featured" },
    { label: "Sale Products", value: "sale" },
  ];

  const gridViews = [
    { icon: "ti-layout-grid4-alt", target: "five-column" },
    { icon: "ti-layout-grid3-alt", target: "four-column" },
    { icon: "ti-layout-grid2-alt", target: "three-column" },
    { icon: "ti-view-list", target: "list" },
  ];

  const sortOptions = [
    { value: "default", label: "Default sorting" },
    { value: "popularity", label: "Sort by popularity" },
    { value: "rating", label: "Sort by average rating" },
    { value: "latest", label: "Sort by latest" },
    { value: "low-to-high", label: "Sort by price: low to high" },
    { value: "high-to-low", label: "Sort by price: high to low" },
  ];

  const handleFilterClick = (value) => {
    setActiveFilter(value);
    // Trigger filter logic here (e.g., filtering products)
  };

  const handleGridViewChange = (target) => {
    setGridView(target);
    // Trigger grid layout change logic here
  };

  const handleAdvanceFilterClick = () => {
    // Toggle advanced filter modal/panel
    console.log("Advanced filter triggered");
  };

  const handleSortChange = (newSort) => {
    console.log("Sorting by:", newSort);
    setSortOrder(newSort);
    // Apply sorting to product list here
  };

  return (
    <div className="shop-page-header">
      <div className="container">
        <div className="row align-items-center">
          {/* Filter Titles */}
          <div className="col-12 col-lg-7 col-md-10 d-none d-md-block">
            <div className="filter-title filter-title--type-two">
              <ul className="product-filter-menu">
                {productFilters.map(({ label, value }) => (
                  <li
                    key={value}
                    className={activeFilter === value ? "active" : ""}
                    onClick={() => handleFilterClick(value)}
                    style={{ cursor: "pointer" }}
                  >
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Filter Icons */}
          <div className="col-12 col-lg-5 col-md-2">
            <div className="filter-icons">
              {/* Sort Dropdown */}

              <div className="single-icon filter-dropdown">
                <select
                  className="nice-select"
                  value={sortOrder}
                  onChange={(e) => handleSortChange(e.target.value)}
                  aria-label="Sort Products"
                >
                  {sortOptions.map(({ value, label }) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Grid Icons */}
              <div className="single-icon grid-icons">
                {gridViews.map(({ icon, target }) => (
                  <a
                    key={target}
                    onClick={() => handleGridViewChange(target)}
                    className={gridView === target ? "active" : ""}
                    style={{ cursor: "pointer", marginRight: "5px" }}
                  >
                    <i className={icon} />
                  </a>
                ))}
              </div>

              {/* Advanced Filter */}
              <div className="single-icon advance-filter-icon">
                <a
                  onClick={handleAdvanceFilterClick}
                  style={{ cursor: "pointer" }}
                >
                  <i className="ion-android-funnel" /> Filters
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopHeader;
