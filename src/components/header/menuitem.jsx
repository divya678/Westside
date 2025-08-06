import React, { useState } from "react";
import { Link } from "react-router-dom"; // Assuming you're using React Router for navigation

const MenuItem = ({ item }) => {
  return (
    <li className={`menu-item-has-children`}>
      <a href="#">{item.title || item.heading || item.label}</a>

      {/* Check if this item has submenus */}
      {item.subMenu ? (
        <ul className={`sub-menu mega-menu mega-menu-column-4`}>
          {item.subMenu.map((subItem, index) => (
            <li key={index}>
              {subItem.heading && (
                <a className="mega-column-title">{subItem.heading}</a>
              )}

              {subItem.items && (
                <ul className="mega-sub-menu">
                  {subItem.items.map((subMenuItem, subIndex) => (
                    <li key={subIndex}>
                      <Link to={subMenuItem.path}>{subMenuItem.label}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      ) : (
        // Render a single item with a link (if no sub-menu)
        <ul className="single-column-menu">
          <li>
            <Link to={item.path}>{item.label}</Link>
          </li>
        </ul>
      )}
    </li>
  );
};

export default MenuItem;
