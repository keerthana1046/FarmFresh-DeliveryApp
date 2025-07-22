import React from 'react';
import './OrderSuccess.css';
import { Link } from 'react-router-dom';

const OrderSuccess = () => {
  return (
    <div className="order-success">
      <div className="success-box">
        <h2>🎉 Order Placed Successfully!</h2>
        <p>Thank you for ordering with FarmFresh. Your food is on the way! 🚚🍔</p>
        <Link to="/">Go back to Home</Link>
      </div>
    </div>
  );
};

export default OrderSuccess;
