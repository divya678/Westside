import React, { useEffect } from "react";
import OffCanvasCart from "../shoppingCart/cartCanvas";
import { useSessionContext } from "@supabase/auth-helpers-react";
import WishlistCanvas from "../wishlist/wishlistCanvas";
import MenuItem from "./menuitem";
import { menuData } from "./headerData";
import { Link } from "react-router-dom";
import MobileMenuItem from "./mobilemenuitem";
import MyAccountCanvas from "../myAccount/myccountCanvas";
import useCartStore from "../../globalStore/cartStore";
import useWishlistStore from "../../globalStore/wishlistStore";

export default function HomeHeader() {
  const { session, isLoading } = useSessionContext();
  const { fetchCart, totalQuantity } =
    useCartStore();
  const { wishlistData, fetchWishlist } =
    useWishlistStore();


  const quantity = totalQuantity(); // ✅ Call the function

  useEffect(() => {
    fetchCart();
    fetchWishlist();
  }, []);


  const linkHref = isLoading ? "#" : session ? "/myaccount" : "/login";

  const icons = [
    {
      className: "monitor",
      href: "/",
      icon: "ion-monitor",
    },
    {
      className: "search",
      href: "#",
      icon: "ion-ios-search-strong",
      id: "search-icon",
    },
    {
      className: "user-login, account",
      href: "#",
      icon: "ion-android-person",
      id: "offcanvas-account-icon",
    },
    {
      className: "wishlist",
      href: "#",
      icon: "ion-android-favorite-outline",
      id: "offcanvas-wishlist-icon",
      count: wishlistData?.length > 0 ? wishlistData?.length : "",
    },
    {
      className: "cart",
      href: "#",
      icon: "ion-ios-cart",
      id: "offcanvas-cart-icon",
      count: quantity > 0 ? quantity : "",
    },
  ];

  return (
    <div>
      <header className="header header-offcanvas-about header-sticky">
        {/*=======  header bottom  =======*/}
        <div className="header-bottom pt-md-40 pb-md-40 pt-sm-40 pb-sm-40">
          <div className="container wide">
            {/*=======  header bottom container  =======*/}
            <div className="header-bottom-container">
              {/*=======  logo with off canvas  =======*/}
              <div className="logo-with-offcanvas d-flex">
                {/*=======  offcanvas about icon  =======*/}

                {/*=======  End of offcanvas about icon  =======*/}
                {/*=======  logo   =======*/}
                <div className="logo">
                  <a href="home">
                    <img
                      src="assets/images/logo.png"
                      className="img-fluid"
                      alt=""
                    />
                  </a>
                </div>
                {/*=======  End of logo   =======*/}
              </div>
              {/*=======  End of logo with off canvas  =======*/}
              {/*=======  header bottom navigation  =======*/}
              <div className="header-bottom-navigation">
                <div className="site-main-nav d-none d-lg-block">
                  <nav className="site-nav center-menu">
                    <ul>
                      {menuData.map((menu, index) => (
                        <MenuItem key={index} item={menu} />
                      ))}
                    </ul>
                  </nav>
                </div>
              </div>
              {/*=======  End of header bottom navigation  =======*/}
              {/*=======  headeer right container  =======*/}
              <div className="header-right-container">
                <div className="header-right-icons d-flex justify-content-end align-items-center h-100">
                  {icons.map((item, index) => (
                    <div
                      className={`single-icon ${item.className}`}
                      key={index}
                    >
                      <Link to={item.href} id={item.id || undefined}>
                        <i className={item.icon} />
                        {item.count && (
                          <span className="count">{item.count}</span>
                        )}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
              {/*=======  End of headeer right container  =======*/}
            </div>
            {/*=======  End of header bottom container  =======*/}
            {/* Mobile Navigation Start Here */}
            <div className="site-mobile-navigation d-block d-lg-none">
              <div id="dl-menu" className="dl-menuwrapper site-mobile-nav">
                <button className="dl-trigger hamburger hamburger--spin">
                  <span className="hamburger-box">
                    <span className="hamburger-inner" />
                  </span>
                </button>
                <ul className="dl-menu dl-menu-toggle">
                  {menuData.map((item, index) => (
                    <MobileMenuItem item={item} key={index} />
                  ))}
                </ul>
              </div>
            </div>
            {/* Mobile Navigation End Here */}
          </div>
        </div>
        {/*=======  End of header bottom  =======*/}
      </header>
      {/* cart overlay*/}
      <OffCanvasCart />
      <WishlistCanvas />
      <MyAccountCanvas />
    </div>
  );
}
