import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Breadcrumb from "../productListing/breadcrumb";
import { supabase } from "../../supabaseClient";

const OrderHistory = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [orderHistory, setOrderHistory] = useState([]);

  const breadcrumbItems = [
    { label: "HOME", link: "/" },
    { label: "Order History", active: true },
  ];

  const getOrdersHistory = async () => {
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      // toast.error("Please login");
      return;
    }
    const { data, error } = await supabase
      .from("Orders Table")
      .select(
        `*,
    Order History: "Order History" (
      product_id,
      product_name,
      image,
      quantity,
      price,
      total
    )
  `
      )
      .eq("user_id", user?.id) // or .eq("id", ORDER_ID) for a single order
      .eq("id", id) // match specific order ID
      .order("created_at", { ascending: false });
    console.log(data, "orderhs");
    setOrderHistory(data);
  };

  useEffect(() => {
    getOrdersHistory();
  }, []);

  console.log(orderHistory, "history");

  return (
    <div>
      {/*=======  breadcrumb area =======*/}
      <Breadcrumb title="Shop" items={breadcrumbItems} />
      {/*=======  End of breadcrumb area =======*/}
      {orderHistory?.map((history) => (
        <div className="shopping-cart-area mb-130">
          <div className="container">
            <div className="row">
              {/* Cart Table */}
              <div className="col-lg-12 mb-30">
                <div className="cart-table-container">
                  <table className="cart-table">
                    <thead>
                      <tr>
                        <th className="product-name" colSpan={2}>
                          Product
                        </th>
                        <th className="product-price">Price</th>
                        <th className="product-quantity">Quantity</th>
                        <th className="product-subtotal">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {history?.OrderHistory?.map((item, index) => (
                        <tr key={index}>
                          <td className="product-thumbnail">
                            <a href="shop-product-basic.html">
                              <img
                                src={item.image[0]}
                                className="img-fluid"
                                alt={item.product_name}
                              />
                            </a>
                          </td>
                          <td className="product-name">
                            <a href="shop-product-basic.html">
                              {item.product_name}
                            </a>
                            <span className="product-variation">
                              {item.variation}
                            </span>
                          </td>
                          <td className="product-price">
                            <span className="price">{item.price}</span>
                          </td>
                          <td className="product-price">
                            <span className="price">{item.quantity}</span>
                          </td>
                          <td className="total-price">
                            <span className="price">{item.total}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Coupon Section */}
              <div className="col-lg-12 mb-80">
                <div className="cart-coupon-area pb-30">
                  <div className="row align-items-end">
                    <div className="col-lg-6 text-start text-lg p-4">
                      <h4 className="text-base font-semibold text-gray-800 mb-2">
                        Billing Address:
                      </h4>
                      <div className="text-sm text-gray-700">
                        {history?.address?.name}
                      </div>
                      <div className="text-sm text-gray-700">
                        {history?.address?.street}
                      </div>
                      <div className="text-sm text-gray-700">
                        {history?.address?.city}, {history?.address?.pin}
                      </div>
                      <div className="text-sm text-gray-700">
                        {history?.address?.phone}
                      </div>
                    </div>

                    <div className="col-lg-6 text-start text-lg">
                      <div className="flex flex-wrap items-center gap-3">
                        <h4 className="text-base font-semibold text-gray-800 mb-2">
                          Status
                        </h4>
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${
                            history?.status === "pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : history?.status === "delivered"
                              ? "bg-green-100 text-green-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {history?.status}
                        </span>

                        <button
                          className="lezada-button lezada-button--medium"
                          onClick={() =>
                            navigate(`/track-order/${history?.id}`)
                          }
                        >
                          Track Order
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
      {/*=====  End of cart page content  ======*/}
    </div>
  );
};

export default OrderHistory;
