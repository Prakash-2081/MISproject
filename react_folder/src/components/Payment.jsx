import React from "react";
import { useLocation } from "react-router-dom";
// import "../style/Payment.css"; // Add styles here if needed

const Payment = () => {
  // Extract the package price passed via the route or URL query
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const totalAmount = parseFloat(queryParams.get("totalAmount")) || 0;

  // Define additional charges
  const delivery_charge = 100;
  const service_charge = 500;
  const tax_amount = 5;

  // Calculate the total amount
  const total_amount =
  totalAmount + delivery_charge + service_charge + tax_amount;

  return (
    <div className="container">
      <div className="payment">
        <form
          id="paymentForm"
          action="https://rc-epay.esewa.com.np/api/epay/main/v2/form"
          method="POST"
        >
          <input
            value={total_amount}
            name="tAmt"
            type="hidden"
          />
          <input
            value={totalAmount}
            name="amt"
            type="hidden"
          />
          <input
            value={tax_amount}
            name="txAmt"
            type="hidden"
          />
          <input
            value={service_charge}
            name="psc"
            type="hidden"
          />
          <input
            value={delivery_charge}
            name="pdc"
            type="hidden"
          />
          <input
            value="EPAYTEST"
            name="scd"
            type="hidden"
          />
          <input
            value="unique_package_id"
            name="pid"
            type="hidden"
          />
         <input type="hidden" id="success_url"  name="success_url" value="https://esewa.com.np" required />
         <input type="hidden" id="failure_url" name="failure_url" value="https://google.com" required />

          <button className="pay btn btn-success" type="submit">
            Pay with eSewa
          </button>
        </form>
      </div>
    </div>
  );
};

export default Payment;
