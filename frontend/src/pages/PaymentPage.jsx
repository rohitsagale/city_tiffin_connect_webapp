import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PaymentPage = () => {
 const { user } = useAuth();
 const navigate = useNavigate();
 const [paymentMethod, setPaymentMethod] = useState('razorpay');
 const [isProcessing, setIsProcessing] = useState(false);

 const subscriptionPlan = {
  provider: "Mama's Kitchen",
  plan: "Monthly Subscription",
  price: 2500,
  duration: "1 Month",
  meals: "Lunch + Dinner (Daily)",
  startDate: new Date().toISOString().split('T')[0]
 };

 const handlePayment = async () => {
  if (!user) {
   alert('Please login to proceed with payment');
   return;
  }

  setIsProcessing(true);

  try {
   // Simulate payment processing
   await new Promise(resolve => setTimeout(resolve, 2000));

   // In real app, integrate with Razorpay/Stripe API here
   const paymentSuccess = true; // Simulate successful payment

   if (paymentSuccess) {
    alert('Payment Successful! Your subscription has been activated.');
    navigate('/user-dashboard');
   } else {
    alert('Payment failed. Please try again.');
   }
  } catch (error) {
   console.error('Payment error:', error);
   alert('Payment failed. Please try again.');
  } finally {
   setIsProcessing(false);
  }
 };

 return (
  <div className="container py-5">
   <div className="row justify-content-center">
    <div className="col-md-8">
     <div className="dashboard-card">
      <h2 className="text-center mb-4">Complete Your Subscription</h2>

      {/* Order Summary */}
      <div className="card mb-4">
       <div className="card-header">
        <h5 className="mb-0">Order Summary</h5>
       </div>
       <div className="card-body">
        <div className="row">
         <div className="col-6">
          <strong>Provider:</strong>
         </div>
         <div className="col-6">
          {subscriptionPlan.provider}
         </div>
        </div>
        <div className="row">
         <div className="col-6">
          <strong>Plan:</strong>
         </div>
         <div className="col-6">
          {subscriptionPlan.plan}
         </div>
        </div>
        <div className="row">
         <div className="col-6">
          <strong>Duration:</strong>
         </div>
         <div className="col-6">
          {subscriptionPlan.duration}
         </div>
        </div>
        <div className="row">
         <div className="col-6">
          <strong>Meals Included:</strong>
         </div>
         <div className="col-6">
          {subscriptionPlan.meals}
         </div>
        </div>
        <div className="row">
         <div className="col-6">
          <strong>Start Date:</strong>
         </div>
         <div className="col-6">
          {subscriptionPlan.startDate}
         </div>
        </div>
        <hr />
        <div className="row">
         <div className="col-6">
          <strong>Total Amount:</strong>
         </div>
         <div className="col-6">
          <h5 className="text-success">₹{subscriptionPlan.price}</h5>
         </div>
        </div>
       </div>
      </div>

      {/* Payment Method */}
      <div className="card mb-4">
       <div className="card-header">
        <h5 className="mb-0">Select Payment Method</h5>
       </div>
       <div className="card-body">
        <div className="form-check mb-3">
         <input
          className="form-check-input"
          type="radio"
          name="paymentMethod"
          value="razorpay"
          checked={paymentMethod === 'razorpay'}
          onChange={(e) => setPaymentMethod(e.target.value)}
         />
         <label className="form-check-label">
          <strong>Razorpay</strong> - UPI, Cards, Net Banking
         </label>
        </div>
        <div className="form-check mb-3">
         <input
          className="form-check-input"
          type="radio"
          name="paymentMethod"
          value="paytm"
          checked={paymentMethod === 'paytm'}
          onChange={(e) => setPaymentMethod(e.target.value)}
         />
         <label className="form-check-label">
          <strong>Paytm Wallet</strong>
         </label>
        </div>
        <div className="form-check">
         <input
          className="form-check-input"
          type="radio"
          name="paymentMethod"
          value="card"
          checked={paymentMethod === 'card'}
          onChange={(e) => setPaymentMethod(e.target.value)}
         />
         <label className="form-check-label">
          <strong>Credit/Debit Card</strong>
         </label>
        </div>

        {/* Card Details (show only if card selected) */}
        {paymentMethod === 'card' && (
         <div className="mt-4">
          <div className="row">
           <div className="col-12 mb-3">
            <label className="form-label">Card Number</label>
            <input type="text" className="form-control" placeholder="1234 5678 9012 3456" />
           </div>
           <div className="col-md-6 mb-3">
            <label className="form-label">Expiry Date</label>
            <input type="text" className="form-control" placeholder="MM/YY" />
           </div>
           <div className="col-md-6 mb-3">
            <label className="form-label">CVV</label>
            <input type="text" className="form-control" placeholder="123" />
           </div>
           <div className="col-12 mb-3">
            <label className="form-label">Card Holder Name</label>
            <input type="text" className="form-control" placeholder="John Doe" />
           </div>
          </div>
         </div>
        )}
       </div>
      </div>

      {/* Terms and Conditions */}
      <div className="card mb-4">
       <div className="card-body">
        <div className="form-check">
         <input className="form-check-input" type="checkbox" id="termsCheck" />
         <label className="form-check-label" htmlFor="termsCheck">
          I agree to the <a href="#">Terms and Conditions</a> and <a href="#">Privacy Policy</a>.
          I understand that the subscription will auto-renew unless cancelled 7 days before the end of the billing cycle.
         </label>
        </div>
       </div>
      </div>

      {/* Payment Button */}
      <div className="text-center">
       <button
        className="btn btn-primary btn-lg px-5"
        onClick={handlePayment}
        disabled={isProcessing}
       >
        {isProcessing ? (
         <>
          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
          Processing Payment...
         </>
        ) : (
         `Pay ₹${subscriptionPlan.price}`
        )}
       </button>
       <p className="text-muted mt-3">
        🔒 Your payment is secure and encrypted
       </p>
      </div>

      {/* Benefits */}
      <div className="mt-4">
       <h6>What's included in your subscription:</h6>
       <ul className="list-unstyled">
        <li>✅ Freshly cooked meals daily</li>
        <li>✅ Free delivery to your doorstep</li>
        <li>✅ Hygienic packaging</li>
        <li>✅ Flexible cancellation policy</li>
        <li>✅ 24/7 customer support</li>
       </ul>
      </div>
     </div>
    </div>
   </div>
  </div>
 );
};

export default PaymentPage;