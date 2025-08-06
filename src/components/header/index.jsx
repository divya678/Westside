import React from 'react';
import { homeNavData, shopNavData, pagesNevData, userLoginData } from './headerData'; // Adjust the import path as necessary


const preventDefault = (e) => e.preventDefault();

const Header = () => {
  return (
    <header className="header header-nontransparent-overlay-menu static-header creative-home-header header-sticky">
      <div className="header-bottom pt-10 pb-10">
        <div className="container wide">
          <div className="header-bottom-container">
            {/* Logo and Menu Icon */}
            <div className="logo-with-offcanvas d-flex">
              <div className="overlay-menu-icon mr-20 d-none d-lg-block">
                <a href="#" onClick={preventDefault} id="overlay-menu-icon">
                  <i className="ion-navicon" />
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div className="header-bottom-navigation">
              <div className="site-main-nav d-none d-lg-block">
                <nav className="site-nav center-menu">
                  <ul>
                    {/* Home Mega Menu */}
                    <li className="menu-item-has-children">
                      <a href="home">Home</a>
                      <ul className="sub-menu mega-menu mega-menu-column-5">
                        {[...Array(4)].map((_, i) => (
                          <li key={`home-group-${i}`}>
                            <a href="#" onClick={preventDefault} className="mega-column-title">Home Group</a>
                            <ul className="mega-sub-menu">
                              {homeNavData.map(([link, label, img], j) => (
                                <li key={`home-item-${j}`}>
                                  <a href={link}>{label}</a>
                                  <img src={`assets/images/home-preview/${img}`} className="img-fluid" alt={label} />
                                </li>
                              )).slice(i * 5, (i + 1) * 5)}
                            </ul>
                          </li>
                        ))}
                        <li>
                          <div className="menu-image">
                            <img src="assets/images/menu-image/menu-element.png" className="img-fluid" alt="Menu Element" />
                          </div>
                        </li>
                      </ul>
                    </li>

                    {/* Shop Mega Menu */}
                    <li className="menu-item-has-children">
                      <a href="products">Shop</a>
                      <ul className="sub-menu mega-menu mega-menu-column-4">
                        {shopNavData?.map(([title, links], idx) => (
                          <li key={title}>
                            <a href="#" onClick={preventDefault} className="mega-column-title">{title}</a>
                            <ul className="mega-sub-menu">
                              {links?.map((link, i) => (
                                <li key={i}><a href={link}>{link.split('/').pop().replace('.html', '').replace(/-/g, ' ')}</a></li>
                              ))}
                            </ul>
                          </li>
                        ))}
                        <li>
                          <div className="menu-image">
                            <img src="assets/images/menu-image/megamenu-shop.png" className="img-fluid" alt="Shop Menu" />
                          </div>
                        </li>
                      </ul>
                    </li>

                    {/* Elements, Pages, Blog (Similar structure, omitted for brevity) */}
                    <li className="menu-item-has-children">
                      <a href="#" onClick={preventDefault}>Elements</a>
                      {/* ... replicate similar to above if needed */}
                    </li>

                    <li className="menu-item-has-children">
                      <a href="#" onClick={preventDefault}>Pages</a>
                      <ul className="sub-menu single-column-menu">
                        {pagesNevData?.map((page, i) => (
                          <li key={i}><a href={`${page}.html`}>{page.replace(/-/g, ' ')}</a></li>
                        ))}
                      </ul>
                    </li>

                    <li className="menu-item-has-children">
                      <a href="#" onClick={preventDefault}>Blog</a>
                      {/* ... replicate similar to above if needed */}
                    </li>
                  </ul>
                </nav>
              </div>
            </div>

            {/* Logo */}
            <div className="logo">
              <a href="home">
                <img src="/assets/images/logo.png" className="img-fluid" alt="Logo" />
              </a>
            </div>

            {/* Header Right Icons */}
            <div className="header-right-container">
              <div className="header-right-icons d-flex justify-content-end align-items-center h-100">
                {userLoginData?.map(({ icon, id, link = '#', count }, idx) => (
                  <div className={`single-icon ${icon.includes('person') ? 'user-login' : ''}`} key={idx}>
                    <a
                      href={link}
                      onClick={link === '#' ? preventDefault : undefined}
                      {...(id ? { id } : {})}
                    >
                      <i className={icon} />
                      {count && <span className="count">{count}</span>}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
