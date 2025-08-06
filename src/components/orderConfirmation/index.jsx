import React from "react";
import Breadcrumb from "../productListing/breadcrumb";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";

const OrderConfirmation = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <>
      <Breadcrumb />
      <div className="order-tracking-area mb-130">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-10 col-12 offset-lg-3 offset-md-1">
              {/*=======  order tracking box  =======*/}
              <div className="order-tracking-box pt-50 pr-50 pb-50 pl-50  pt-xxs-40 pr-xxs-20 pb-xxs-40 pl-xxs-20">
                <p className="mb-2">
                  Thank you! Your order has been placed successfully.
                </p>
                <p>
                  Your Order ID is:
                  <span className="font-bold">{` ${id}`}</span>
                </p>
                <p className="info-text mb-20">
                  A confirmation email has been sent to the address you
                  provided. You can track the status of your order at any time
                  by entering your Order ID on our “Track Your Order” page.
                </p>
                {/*=======  order-tracking form  =======*/}
                <div className="lezada-form order-tracking-form">
                  <div className="col-lg-12 text-center mt-40">
                    <button
                      onClick={() => navigate("/myaccount")}
                      className="lezada-button lezada-button--medium order-tracking-button"
                    >
                      View Order Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
            {/*=======  End of order tracking box  =======*/}
          </div>
        </div>
      </div>
    </>
  );
};

export default OrderConfirmation;
