import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const totalAmount = parseFloat(queryParams.get("totalAmount")) || 0;

  // Define charges
  const delivery_charge = 100;
  const service_charge = 50;
  const tax_amount = 13;

  // Calculate total
  const total_amount =
    totalAmount + delivery_charge + service_charge + tax_amount;

  // Generate unique transaction ID
  const generateTransactionId = () => {
    return "TXN_" + Date.now();
  };

  const [transactionId] = useState(generateTransactionId());

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow rounded">
            <div className="card-header text-center bg-success text-white">
              <h3>Payment Summary</h3>
            </div>
            <div className="card-body">
              <div className="payment-summary mb-4">
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal:</span>
                  <span>Rs. {totalAmount}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Delivery Charge:</span>
                  <span>Rs. {delivery_charge}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Service Charge:</span>
                  <span>Rs. {service_charge}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Tax Amount:</span>
                  <span>Rs. {tax_amount}</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between mb-3">
                  <strong>Total Amount:</strong>
                  <strong>Rs. {total_amount}</strong>
                </div>
              </div>

              {/* eSewa Sandbox Payment Form */}
              <form
  action="https://rc-epay.esewa.com.np/api/epay/main/v2/form"
  method="POST"
  target="_self"
>

                <input type="hidden" name="tAmt" value={total_amount} />
                <input type="hidden" name="amt" value={totalAmount} />
                <input type="hidden" name="txAmt" value={tax_amount} />
                <input type="hidden" name="psc" value={service_charge} />
                <input type="hidden" name="pdc" value={delivery_charge} />
                <input type="hidden" name="scd" value="EPAYTEST" />
                <input type="hidden" name="pid" value={transactionId} />

                {/* Success & Failure Redirect */}
                <input
                  type="hidden"
                  name="su"
                  value={`${window.location.origin}/payment-success`}
                />
                <input
                  type="hidden"
                  name="fu"
                  value={`${window.location.origin}/payment-failure`}
                />

                <button
                  className="btn btn-success btn-lg w-100"
                  type="submit"
                  disabled={totalAmount <= 0}
                >
                  <img
                    src="https://esewa.com.np/common/images/esewa_logo.png"
                    alt="eSewa"
                    style={{ height: "20px", marginRight: "10px" }}
                  />
                  Pay Rs. {total_amount} with eSewa
                </button>
              </form>

              {totalAmount <= 0 && (
                <div className="alert alert-warning mt-3">
                  <i className="fas fa-exclamation-triangle me-2"></i>
                  Please add items to your cart before proceeding with payment.
                </div>
              )}

              <div className="mt-3">
                <button
                  className="btn btn-outline-secondary w-100"
                  onClick={() => navigate("/checkout")}
                >
                  ← Back to Checkout
                </button>
              </div>
            </div>
          </div>

          {/* Debug Info */}
          <div className="card mt-3">
            <div className="card-header bg-light">
              <h6>Debug Info (Remove in Production)</h6>
            </div>
            <div className="card-body">
              <small className="text-muted">
                <div>
                  <strong>Transaction ID:</strong> {transactionId}
                </div>
                <div>
                  <strong>Total Amount:</strong> {total_amount}
                </div>
                <div>
                  <strong>Product Amount:</strong> {totalAmount}
                </div>
                <div>
                  <strong>Success URL:</strong> {window.location.origin}
                  /payment-success
                </div>
                <div>
                  <strong>Failure URL:</strong> {window.location.origin}
                  /payment-failure
                </div>
              </small>
            </div>
          </div>

          {/* Sandbox Test Credentials */}
          <div className="card mt-3">
            <div className="card-header bg-info text-white">
              <h5>eSewa Sandbox Test</h5>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-6">
                  <strong>Test eSewa IDs:</strong>
                  <ul className="list-unstyled">
                    <li>9806800001</li>
                    <li>9806800002</li>
                    <li>9806800003</li>
                  </ul>
                </div>
                <div className="col-md-6">
                  <strong>Password:</strong> Nepal@123 <br />
                  <strong>MPIN:</strong> 1122, 1133, 1144
                </div>
              </div>
              <div className="alert alert-info mt-2">
                <small>
                  Use these credentials in the sandbox (testing mode). Your
                  success/failure redirect pages must exist for testing.
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
