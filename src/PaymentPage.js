// PaymentPage.js
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './PaymentPage.css'; // You can style this page as needed

function PaymentPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const mobile = location.state?.mobile;

  const handleConfirmPayment = () => {
    alert('Payment successful! Thank you for your purchase.');
    navigate('/'); // Redirect to home after confirmation
  };

  if (!mobile) {
    return (
      <div className="payment-page">
        <h2>No mobile selected</h2>
        <p>Please go back to the home page and select a mobile.</p>
        <button onClick={() => navigate('/')}>Go Back</button>
      </div>
    );
  }

  return (
    <div className="payment-page">
      <h2>Payment Details</h2>
      <div className="mobile-summary">
        <img src={mobile.image} alt={mobile.name} className="mobile-image" />
        <div>
          <h3>{mobile.name}</h3>
          <p>{mobile.description}</p>
          <p><strong>Price:</strong> ${mobile.price}</p>
        </div>
      </div>

      <button className="confirm-button" onClick={handleConfirmPayment}>
        Confirm Payment
      </button>
    </div>
  );
}

export default PaymentPage;
