import React from 'react';
import { useNavigate } from 'react-router-dom';

const PaymentFailure = () => {
  const navigate = useNavigate();

  const handleRetryPayment = () => {
    navigate('/checkout'); // Navigate back to checkout
  };

  const handleGoHome = () => {
    navigate('/'); // Navigate to home page
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card text-center">
            <div className="card-body">
              <div className="mb-4">
                <i className="fas fa-times-circle text-danger" style={{fontSize: '4rem'}}></i>
              </div>
              
              <h2 className="text-danger mb-3">Payment Failed!</h2>
              <p className="text-muted mb-4">
                Unfortunately, your payment could not be processed. This might be due to:
              </p>

              <div className="text-start mb-4">
                <ul className="list-unstyled">
                  <li className="mb-2">
                    <i className="fas fa-exclamation-circle text-warning me-2"></i>
                    Insufficient balance in your eSewa account
                  </li>
                  <li className="mb-2">
                    <i className="fas fa-exclamation-circle text-warning me-2"></i>
                    Network connectivity issues
                  </li>
                  <li className="mb-2">
                    <i className="fas fa-exclamation-circle text-warning me-2"></i>
                    Transaction was cancelled by user
                  </li>
                  <li className="mb-2">
                    <i className="fas fa-exclamation-circle text-warning me-2"></i>
                    Technical issues with the payment gateway
                  </li>
                </ul>
              </div>

              <div className="d-grid gap-2">
                <button 
                  className="btn btn-primary" 
                  onClick={handleRetryPayment}
                >
                  <i className="fas fa-redo me-2"></i>
                  Retry Payment
                </button>
                <button 
                  className="btn btn-outline-secondary" 
                  onClick={handleGoHome}
                >
                  <i className="fas fa-home me-2"></i>
                  Go to Home
                </button>
              </div>

              <div className="mt-4">
                <p className="text-muted small">
                  If you continue to experience issues, please contact our support team.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentFailure;