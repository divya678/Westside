import React, { useState, useEffect } from "react";
import { supabase } from "../../supabaseClient";
import Breadcrumb from "../productListing/breadcrumb";

const tabs = [
  { id: "orders", label: "Orders" },
  { id: "download", label: "Download" },
  { id: "payment-method", label: "Payment Method" },
  { id: "address-edit", label: "Address" },
  { id: "account-info", label: "Account Details" },
];

const MyAccount = () => {
  const [activeTab, setActiveTab] = useState("orders");
  const [orderHistory, setOrderHistory] = useState([]);

  const handleTabClick = (id) => {
    setActiveTab(id);
  };

  const logout = async () => {
    await supabase.auth.signOut();
  };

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
        `
      *,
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
      .order("created_at", { ascending: false });
    console.log(data, "orderhs");
    setOrderHistory(data);
  };

  useEffect(() => {
    getOrdersHistory();
  }, []);

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <>
      <Breadcrumb />
      <div className="my-account-area mb-130 mb-md-70 mb-sm-70 mb-xs-70 mb-xxs-70">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 ">
              <div className="row">
                {/* Tab Menu */}
                <div className="col-lg-12 col-md-12">
                  <div className="myaccount-tab-menu nav" role="tablist">
                    {tabs.map((tab) => (
                      <a
                        key={tab.id}
                        href={`#${tab.id}`}
                        className={activeTab === tab.id ? "active" : ""}
                        data-bs-toggle="tab"
                        onClick={() => handleTabClick(tab.id)}
                      >
                        {tab.label}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Tab Content */}
                <div className="col-lg-12 col-md-12">
                  <div className="tab-content" id="myaccountContent">
                    {/* Orders */}
                    {activeTab === "orders" && (
                      <div className="tab-pane fade show active">
                        <div className="myaccount-content">
                          <h3>Orders</h3>
                          <div className="myaccount-table table-responsive text-center">
                            <table className="table table-bordered">
                              <thead className="thead-light">
                                <tr>
                                  <th>Order</th>
                                  <th>Date</th>
                                  <th>Status</th>
                                  <th>Total</th>
                                  <th>Action</th>
                                </tr>
                              </thead>
                              <tbody>
                                {orderHistory?.map((order) => (
                                  <tr key={order}>
                                    <td>{order?.id}</td>
                                    <td>{formatDate(order?.created_at)}</td>
                                    <td>{order?.status}</td>
                                    <td>${order?.total}</td>
                                    <td>
                                      <a
                                        href={`/order-history/${order?.id}`}
                                        className="check-btn sqr-btn"
                                      >
                                        View
                                      </a>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Download */}
                    {activeTab === "download" && (
                      <div className="tab-pane fade show active">
                        <div className="myaccount-content">
                          <h3>Downloads</h3>
                          <div className="myaccount-table table-responsive text-center">
                            <table className="table table-bordered">
                              <thead className="thead-light">
                                <tr>
                                  <th>Product</th>
                                  <th>Date</th>
                                  <th>Expire</th>
                                  <th>Download</th>
                                </tr>
                              </thead>
                              <tbody>
                                {[1, 2].map((item) => (
                                  <tr key={item}>
                                    <td>Product {item}</td>
                                    <td>Aug 22, 2022</td>
                                    <td>Yes</td>
                                    <td>
                                      <a href="#" className="check-btn sqr-btn">
                                        <i className="fa fa-cloud-download" />{" "}
                                        Download File
                                      </a>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Payment Method */}
                    {activeTab === "payment-method" && (
                      <div className="tab-pane fade show active">
                        <div className="myaccount-content">
                          <h3>Payment Method</h3>
                          <p className="saved-message">
                            You Can't Save Your Payment Method yet.
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Address Edit */}
                    {activeTab === "address-edit" && (
                      <div className="tab-pane fade show active">
                        <div className="myaccount-content">
                          <h3>Billing Address</h3>
                          <address>
                            <p>
                              <strong>Alex Tuntuni</strong>
                            </p>
                            <p>
                              1355 Market St, Suite 900 <br />
                              San Francisco, CA 94103
                            </p>
                            <p>Mobile: (123) 456-7890</p>
                          </address>
                          <a href="#" className="check-btn sqr-btn">
                            <i className="fa fa-edit" /> Edit Address
                          </a>
                        </div>
                      </div>
                    )}

                    {/* Account Info */}
                    {activeTab === "account-info" && (
                      <div className="tab-pane fade show active">
                        <div className="myaccount-content">
                          <h3>Account Details</h3>
                          <div className="account-details-form">
                            <form action="#">
                              <div className="row">
                                <div className="col-lg-6">
                                  <div className="single-input-item">
                                    <label
                                      htmlFor="first-name"
                                      className="required"
                                    >
                                      First Name
                                    </label>
                                    <input type="text" id="first-name" />
                                  </div>
                                </div>
                                <div className="col-lg-6">
                                  <div className="single-input-item">
                                    <label
                                      htmlFor="last-name"
                                      className="required"
                                    >
                                      Last Name
                                    </label>
                                    <input type="text" id="last-name" />
                                  </div>
                                </div>
                              </div>
                              <div className="single-input-item">
                                <label
                                  htmlFor="display-name"
                                  className="required"
                                >
                                  Display Name
                                </label>
                                <input type="text" id="display-name" />
                              </div>
                              <div className="single-input-item">
                                <label htmlFor="email" className="required">
                                  Email Address
                                </label>
                                <input type="email" id="email" />
                              </div>
                              <fieldset>
                                <legend>Password change</legend>
                                <div className="single-input-item">
                                  <label
                                    htmlFor="current-pwd"
                                    className="required"
                                  >
                                    Current Password
                                  </label>
                                  <input type="password" id="current-pwd" />
                                </div>
                                <div className="row">
                                  <div className="col-lg-6">
                                    <div className="single-input-item">
                                      <label
                                        htmlFor="new-pwd"
                                        className="required"
                                      >
                                        New Password
                                      </label>
                                      <input type="password" id="new-pwd" />
                                    </div>
                                  </div>
                                  <div className="col-lg-6">
                                    <div className="single-input-item">
                                      <label
                                        htmlFor="confirm-pwd"
                                        className="required"
                                      >
                                        Confirm Password
                                      </label>
                                      <input type="password" id="confirm-pwd" />
                                    </div>
                                  </div>
                                </div>
                              </fieldset>
                              <div className="single-input-item">
                                <button className="check-btn sqr-btn">
                                  Save Changes
                                </button>
                              </div>
                            </form>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                {/* Tab Content End */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MyAccount;
