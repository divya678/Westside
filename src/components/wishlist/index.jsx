import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Breadcrumb from "../productListing/breadcrumb";
import {HashLoader} from "react-spinners"; 
// import  Wishlist  from "./wishlistCanvas";
import { EmptyCart } from "../shoppingCart/cartCanvas";
import useWishlistStore from "../../globalStore/wishlistStore";
import WishlistCard from "./wishlistContainer";

const Wishlist = () => {
  const navigate = useNavigate();
  const [quantities, setQuantities] = useState({});

  const breadcrumbItems = [
    { label: "HOME", link: "/" },
    { label: "SHOPPING CART", active: true },
  ];

  const { wishlistData, fetchWishlist } =
    useWishlistStore();

  useEffect(() => {
    fetchWishlist();
  }, []);

  

  return (
    // wishlistData ?
    <div>
      {/*=======  breadcrumb area =======*/}
      <Breadcrumb title="Shop" items={breadcrumbItems} />
      {/*=======  End of breadcrumb area =======*/}

      <div className="shopping-cart-area mb-130">
        <div className="container">
          {wishlistData?.length > 0 ? (
            <div className="row">
              {/* Cart Table */}
              <div className="wish-container flex gap-16">
                {wishlistData?.map((item, index) => (
                  <WishlistCard
                    data={item}
                    key={index}
                  />
                ))}
              </div>
            </div>
          ) : (
            <EmptyCart />
          )}
        </div>
      </div>
      {/*=====  End of cart page content  ======*/}
    </div> 
    // <HashLoader color="#f4cffd" />
  );
};

export default Wishlist;
