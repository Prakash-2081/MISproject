import React, { useContext } from 'react';
import { useContextApi } from '../store/AllContext';
import style from '../style/Checkout.module.css';
import { useNavigate } from 'react-router-dom';

const CheckOut = () => {
    const { item } = useContext(useContextApi); // Fetch items from context
    const cartItems = item.filter((product) => product.inCart); // Only items added to the cart
    const navigate = useNavigate();
    
    // Calculate total price
    const totalAmount = cartItems.reduce(
      (total, product) => total + product.original_price,
      0
    );
    
    const handlePayment = () => {
        // Navigate to payment page with total amount as query parameter
        navigate(`/payment?totalAmount=${totalAmount}`);
    };
    
    return (
      <div className={style.container}>
        <h2>Checkout Page</h2>
        {cartItems.length === 0 ? (
          <p>Your cart is empty. Add items to proceed!</p>
        ) : (
          <>
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price (Rs)</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((product) => (
                  <tr key={product._id}>
                    <td>{product.item_name}</td>
                    <td>{product.original_price}</td>
                  </tr>
                ))}
                <tr>
                  <td><strong>Total Amount</strong></td>
                  <td><strong>Rs {totalAmount}</strong></td>
                </tr>
              </tbody>
            </table>
            <button 
              className="btn btn-success" 
              onClick={handlePayment}
            >
              Pay Now
            </button>
          </>
        )}
      </div>
    );
}

export default CheckOut;