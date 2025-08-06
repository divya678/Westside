// components/Breadcrumb.jsx

import React from 'react';
import { Link } from 'react-router-dom';

const Breadcrumb = ({ title = 'Page Title', items = [] }) => {
  return (
    <div className="breadcrumb-area breadcrumb-bg-2 pt-50 pb-70 mb-130">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <h1 className="breadcrumb-title">{title}</h1>
            <ul className="breadcrumb-list">
              {items.map((item, index) => (
                <li
                  key={index}
                  className={`breadcrumb-list__item${
                    item.active ? ' breadcrumb-list__item--active' : ''
                  }`}
                >
                  {item.link ? (
                    <Link to={item.link}>{item.label}</Link>
                  ) : (
                    item.label
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Breadcrumb;
