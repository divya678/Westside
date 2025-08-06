import React, { useState, useEffect } from "react";
import Breadcrumb from "../productListing/breadcrumb";
import CartSummary from "../common/cart-summary";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../supabaseClient";
import toast from "react-hot-toast";

const Checkout = () => {
  const breadcrumbItems = [
    { label: "HOME", link: "/" },
    { label: "CHECKOUT", active: true },
  ];
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({ shouldUnregister: false });

  //States

  const [cartData, setCartData] = useState([]);
  const [shippingFee, setShippingFee] = useState(0);

  const fetchCartProduct = async () => {
    const { data, error } = await supabase.from("Cart").select("*");
    setCartData(data);
    if (error) {
      throw error;
    }
    return data;
  };
  useEffect(() => {
    fetchCartProduct();
  }, []);

  const onSubmit = async (data) => {
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      toast.error("Please login to place order.");
      return;
    }

    const subtotal = cartData.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );

    const total = subtotal + shippingFee;

    // Insert into Orders table
    const { data: order, error: orderError } = await supabase
      .from("Orders Table")
      .insert([
        {
          user_id: user.id,
          subtotal,
          shipping_fee: shippingFee,
          total,
          status: "pending",
          payment_status: "pending",
          address: {
            name: "User Name",
            city: "Dehradun",
            pin: "123456",
            phone: "9876543210",
            street: "Example Street",
          },
        },
      ])
      .select()
      .single();

    if (orderError) {
      console.error(orderError);
      toast.error("Failed to place order");
      return;
    }

    // Prepare OrderItems
    const orderItems = cartData.map((item) => {
      const q = item?.quantity < 1 ? 1 : item?.quantity;
      return {
        order_id: order.id,
        product_id: item.product_id,
        product_name: item.product_name,
        image: item.image,
        variation: item.variation,
        price: item.price,
        quantity: q,
        total: q * item.price,
      };
    });

    const { error: itemsError } = await supabase
      .from("Order History")
      .insert(orderItems);

    if (itemsError) {
      console.error(itemsError);
      toast.error("Failed to create order items");
      return;
    }
    navigate(`/order-confirm/${order.id}`);
    console.log("Order placed successfully", order);
    toast.success("Order placed successfully!");    

    // Optional: Clear Cart
    await supabase.from("Cart").delete().eq("user_id", user.id);
  };

  const watchShipDifferent = watch("shipToDifferent", false);
  console.log(watchShipDifferent, "shipp");

  return (
    <div>
      <Breadcrumb title="Shop" items={breadcrumbItems} />
      <div className="checkout-page-area mb-130">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="lezada-form ">
                {/* Checkout Form s*/}
                <div className="row row-40">
                  <div className="col-lg-7 mb-20">
                    {/* Billing Address */}
                    <form
                      className="checkout-form"
                      onSubmit={handleSubmit(onSubmit)}
                    >
                      {/* Billing Address */}
                      <div id="billing-form" className="mb-40">
                        <h4 className="checkout-title">Billing Address</h4>
                        <div className="row">
                          {/* First Name */}
                          <div className="col-md-6 col-12 mb-20">
                            <label>First Name*</label>
                            <input
                              type="text"
                              placeholder="First Name"
                              {...register("billing.firstName", {
                                required: true,
                              })}
                            />
                            {errors.billing?.firstName && (
                              <span className="text-danger">
                                First name is required
                              </span>
                            )}
                          </div>

                          {/* Last Name */}
                          <div className="col-md-6 col-12 mb-20">
                            <label>Last Name*</label>
                            <input
                              type="text"
                              placeholder="Last Name"
                              {...register("billing.lastName", {
                                required: true,
                              })}
                            />
                            {errors.billing?.lastName && (
                              <span className="text-danger">
                                Last name is required
                              </span>
                            )}
                          </div>

                          {/* Email */}
                          <div className="col-md-6 col-12 mb-20">
                            <label>Email Address*</label>
                            <input
                              type="email"
                              placeholder="Email Address"
                              {...register("billing.email", {
                                required: true,
                              })}
                            />
                            {errors.billing?.email && (
                              <span className="text-danger">
                                Email is required
                              </span>
                            )}
                          </div>

                          {/* Phone */}
                          <div className="col-md-6 col-12 mb-20">
                            <label>Phone no*</label>
                            <input
                              type="text"
                              placeholder="Phone number"
                              {...register("billing.phone", {
                                required: true,
                              })}
                            />
                            {errors.billing?.phone && (
                              <span className="text-danger">
                                Phone no is required
                              </span>
                            )}
                          </div>

                          {/* Company */}
                          <div className="col-12 mb-20">
                            <label>Company Name</label>
                            <input
                              type="text"
                              placeholder="Company Name"
                              {...register("billing.company")}
                            />
                          </div>

                          {/* Address */}
                          <div className="col-12 mb-20">
                            <label>Address*</label>
                            <input
                              type="text"
                              placeholder="Address line 1"
                              {...register("billing.address1", {
                                required: true,
                              })}
                            />
                            {errors.billing?.address1 && (
                              <span className="text-danger">
                                Address is required
                              </span>
                            )}
                            <input
                              type="text"
                              placeholder="Address line 2"
                              {...register("billing.address2")}
                            />
                          </div>

                          {/* Country */}
                          <div className="col-md-6 col-12 mb-20">
                            <label>Country*</label>
                            <select
                              className="nice-select"
                              {...register("billing.country", {
                                required: true,
                              })}
                            >
                              <option value="">Select Country</option>
                              <option value="India">India</option>
                              <option value="China">China</option>
                              <option value="Japan">Japan</option>
                            </select>
                            {errors.billing?.country && (
                              <span className="text-danger">
                                Country is required
                              </span>
                            )}
                          </div>

                          {/* City */}
                          <div className="col-md-6 col-12 mb-20">
                            <label>Town/City*</label>
                            <input
                              type="text"
                              placeholder="Town/City"
                              {...register("billing.city", {
                                required: true,
                              })}
                            />
                            {errors.billing?.city && (
                              <span className="text-danger">
                                City is required
                              </span>
                            )}
                          </div>

                          {/* State */}
                          <div className="col-md-6 col-12 mb-20">
                            <label>State*</label>
                            <input
                              type="text"
                              placeholder="State"
                              {...register("billing.state", {
                                required: true,
                              })}
                            />
                            {errors.billing?.State && (
                              <span className="text-danger">
                                State is required
                              </span>
                            )}
                          </div>

                          {/* Zip */}
                          <div className="col-md-6 col-12 mb-20">
                            <label>Zip Code*</label>
                            <input
                              type="text"
                              placeholder="Zip Code"
                              {...register("billing.zip", { required: true })}
                            />
                            {errors.billing?.zip && (
                              <span className="text-danger">
                                Zip code is required
                              </span>
                            )}
                          </div>

                          {/* Checkboxes */}
                          <div className="col-12 mb-20">
                            <div className="check-box">
                              <input
                                type="checkbox"
                                id="shipping_address"
                                {...register("shipToDifferent")}
                              />
                              <label htmlFor="shipping_address">
                                Ship to Different Address
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Shipping Address */}
                      {watchShipDifferent && (
                        <div id="shipping-form" className="mb-40">
                          <h4 className="checkout-title">Shipping Address</h4>
                          <div className="row">
                            {/* Same structure as Billing */}
                            <div className="col-md-6 col-12 mb-20">
                              <label>First Name*</label>
                              <input
                                type="text"
                                placeholder="First Name"
                                {...register("shipping.firstName", {
                                  required: true,
                                })}
                              />
                            </div>

                            <div className="col-md-6 col-12 mb-20">
                              <label>Last Name*</label>
                              <input
                                type="text"
                                placeholder="Last Name"
                                {...register("shipping.lastName", {
                                  required: true,
                                })}
                              />
                            </div>

                            <div className="col-md-6 col-12 mb-20">
                              <label>Email Address*</label>
                              <input
                                type="email"
                                placeholder="Email Address"
                                {...register("shipping.email", {
                                  required: true,
                                })}
                              />
                            </div>

                            <div className="col-md-6 col-12 mb-20">
                              <label>Phone no*</label>
                              <input
                                type="text"
                                placeholder="Phone number"
                                {...register("shipping.phone", {
                                  required: true,
                                })}
                              />
                            </div>

                            <div className="col-12 mb-20">
                              <label>Company Name</label>
                              <input
                                type="text"
                                placeholder="Company Name"
                                {...register("shipping.company")}
                              />
                            </div>

                            <div className="col-12 mb-20">
                              <label>Address*</label>
                              <input
                                type="text"
                                placeholder="Address line 1"
                                {...register("shipping.address1", {
                                  required: true,
                                })}
                              />

                              <input
                                type="text"
                                placeholder="Address line 2"
                                {...register("shipping.address2")}
                              />
                            </div>

                            <div className="col-md-6 col-12 mb-20">
                              <label>Country*</label>
                              <select
                                className="nice-select"
                                {...register("shipping.country", {
                                  required: true,
                                })}
                              >
                                <option value="">Select Country</option>
                                <option value="India">India</option>
                                <option value="China">China</option>
                                <option value="Japan">Japan</option>
                              </select>
                            </div>

                            <div className="col-md-6 col-12 mb-20">
                              <label>Town/City*</label>
                              <input
                                type="text"
                                placeholder="Town/City"
                                {...register("shipping.city", {
                                  required: true,
                                })}
                              />
                            </div>

                            <div className="col-md-6 col-12 mb-20">
                              <label>State*</label>
                              <input
                                type="text"
                                placeholder="State"
                                {...register("shipping.state", {
                                  required: true,
                                })}
                              />
                            </div>

                            <div className="col-md-6 col-12 mb-20">
                              <label>Zip Code*</label>
                              <input
                                type="text"
                                placeholder="Zip Code"
                                {...register("shipping.zip", {
                                  required: true,
                                })}
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Submit */}
                      <div className="col-12 mb-20">
                        <button
                          type="submit"
                          className="lezada-button lezada-button--medium"
                        >
                          Place Order
                        </button>
                      </div>
                    </form>
                  </div>
                  <div className="col-lg-5">
                    <div className="row">
                      {/* Cart Total */}
                      <CartSummary
                        cartData={cartData}
                        shippingFee={shippingFee}
                      />
                      {/* Payment Method */}
                      <div className="col-12">
                        <h4 className="checkout-title">Payment Method</h4>
                        <div className="checkout-payment-method">
                          <div className="single-method">
                            <input
                              type="radio"
                              id="payment_check"
                              name="payment-method"
                              defaultValue="check"
                            />
                            <label htmlFor="payment_check">Check Payment</label>
                            <p data-method="check">
                              Please send a Check to Store name with Store
                              Street, Store Town, Store State, Store Postcode,
                              Store Country.
                            </p>
                          </div>
                          <div className="single-method">
                            <input
                              type="radio"
                              id="payment_bank"
                              name="payment-method"
                              defaultValue="bank"
                            />
                            <label htmlFor="payment_bank">
                              Direct Bank Transfer
                            </label>
                            <p data-method="bank">
                              Please send a Check to Store name with Store
                              Street, Store Town, Store State, Store Postcode,
                              Store Country.
                            </p>
                          </div>
                          <div className="single-method">
                            <input
                              type="radio"
                              id="payment_cash"
                              name="payment-method"
                              defaultValue="cash"
                            />
                            <label htmlFor="payment_cash">
                              Cash on Delivery
                            </label>
                            <p data-method="cash">
                              Please send a Check to Store name with Store
                              Street, Store Town, Store State, Store Postcode,
                              Store Country.
                            </p>
                          </div>
                          <div className="single-method">
                            <input
                              type="radio"
                              id="payment_paypal"
                              name="payment-method"
                              defaultValue="paypal"
                            />
                            <label htmlFor="payment_paypal">Paypal</label>
                            <p data-method="paypal">
                              Please send a Check to Store name with Store
                              Street, Store Town, Store State, Store Postcode,
                              Store Country.
                            </p>
                          </div>
                          <div className="single-method">
                            <input
                              type="radio"
                              id="payment_payoneer"
                              name="payment-method"
                              defaultValue="payoneer"
                            />
                            <label htmlFor="payment_payoneer">Payoneer</label>
                            <p data-method="payoneer">
                              Please send a Check to Store name with Store
                              Street, Store Town, Store State, Store Postcode,
                              Store Country.
                            </p>
                          </div>
                          <div className="single-method">
                            <input type="checkbox" id="accept_terms" />
                            <label htmlFor="accept_terms">
                              I’ve read and accept the terms &amp; conditions
                            </label>
                          </div>
                        </div>
                        <button
                          onClick={() => navigate("/shopping-cart")}
                          className="lezada-button lezada-button--medium mt-30"
                        >
                          Back to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Checkout;
