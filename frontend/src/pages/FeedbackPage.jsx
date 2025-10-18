import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const FeedbackPage = () => {
 const { user } = useAuth();
 const [activeTab, setActiveTab] = useState('give');
 const [feedback, setFeedback] = useState({
  providerId: '',
  rating: 5,
  comment: '',
  foodQuality: 5,
  deliveryTime: 5,
  packaging: 5
 });

 // Mock data for user's subscriptions and previous feedback
 const userSubscriptions = [
  { id: 1, provider: "Mama's Kitchen", status: "Active" },
  { id: 2, provider: "Spice Route", status: "Completed" }
 ];

 const previousFeedback = [
  {
   id: 1,
   provider: "Spice Route",
   rating: 4.5,
   comment: "Good food quality and timely delivery.",
   date: "2024-01-15",
   foodQuality: 5,
   deliveryTime: 4,
   packaging: 4
  }
 ];

 const handleSubmitFeedback = (e) => {
  e.preventDefault();
  if (!user) {
   alert('Please login to submit feedback');
   return;
  }

  if (!feedback.providerId) {
   alert('Please select a provider');
   return;
  }

  // In real app, submit to API
  console.log('Submitting feedback:', feedback);
  alert('Thank you for your feedback!');

  // Reset form
  setFeedback({
   providerId: '',
   rating: 5,
   comment: '',
   foodQuality: 5,
   deliveryTime: 5,
   packaging: 5
  });
 };

 const handleInputChange = (e) => {
  setFeedback({
   ...feedback,
   [e.target.name]: e.target.value
  });
 };

 return (
  <div className="container py-5">
   <div className="row">
    <div className="col-12">
     <div className="dashboard-card">
      <h2>Feedback & Reviews</h2>
      <p className="text-muted">Share your experience with tiffin service providers</p>
     </div>
    </div>
   </div>

   {/* Tabs Navigation */}
   <div className="row mt-4">
    <div className="col-12">
     <ul className="nav nav-tabs">
      <li className="nav-item">
       <button
        className={`nav-link ${activeTab === 'give' ? 'active' : ''}`}
        onClick={() => setActiveTab('give')}
       >
        Give Feedback
       </button>
      </li>
      <li className="nav-item">
       <button
        className={`nav-link ${activeTab === 'history' ? 'active' : ''}`}
        onClick={() => setActiveTab('history')}
       >
        Feedback History
       </button>
      </li>
     </ul>
    </div>
   </div>

   {/* Tab Content */}
   <div className="row mt-4">
    <div className="col-12">
     <div className="dashboard-card">
      {activeTab === 'give' && (
       <div>
        <h4>Submit Your Feedback</h4>
        <p className="text-muted mb-4">
         Help other users and providers by sharing your honest experience
        </p>

        <form onSubmit={handleSubmitFeedback}>
         {/* Provider Selection */}
         <div className="row mb-4">
          <div className="col-md-6">
           <label className="form-label">Select Provider *</label>
           <select
            className="form-select"
            name="providerId"
            value={feedback.providerId}
            onChange={handleInputChange}
            required
           >
            <option value="">Choose a provider...</option>
            {userSubscriptions.map(sub => (
             <option key={sub.id} value={sub.id}>
              {sub.provider} ({sub.status})
             </option>
            ))}
           </select>
          </div>
         </div>

         {/* Overall Rating */}
         <div className="row mb-4">
          <div className="col-12">
           <label className="form-label">Overall Rating *</label>
           <div className="d-flex align-items-center">
            <select
             className="form-select me-3"
             style={{ width: '100px' }}
             name="rating"
             value={feedback.rating}
             onChange={handleInputChange}
             required
            >
             <option value="5">5 ⭐</option>
             <option value="4">4 ⭐</option>
             <option value="3">3 ⭐</option>
             <option value="2">2 ⭐</option>
             <option value="1">1 ⭐</option>
            </select>
            <span className="text-warning fs-5">
             {'⭐'.repeat(feedback.rating)}
            </span>
           </div>
          </div>
         </div>

         {/* Detailed Ratings */}
         <div className="row mb-4">
          <div className="col-12">
           <h6>Detailed Ratings</h6>
           <div className="row">
            <div className="col-md-4 mb-3">
             <label className="form-label">Food Quality</label>
             <select
              className="form-select"
              name="foodQuality"
              value={feedback.foodQuality}
              onChange={handleInputChange}
             >
              <option value="5">5 ⭐ (Excellent)</option>
              <option value="4">4 ⭐ (Very Good)</option>
              <option value="3">3 ⭐ (Good)</option>
              <option value="2">2 ⭐ (Average)</option>
              <option value="1">1 ⭐ (Poor)</option>
             </select>
            </div>
            <div className="col-md-4 mb-3">
             <label className="form-label">Delivery Time</label>
             <select
              className="form-select"
              name="deliveryTime"
              value={feedback.deliveryTime}
              onChange={handleInputChange}
             >
              <option value="5">5 ⭐ (Always on time)</option>
              <option value="4">4 ⭐ (Mostly on time)</option>
              <option value="3">3 ⭐ (Sometimes delayed)</option>
              <option value="2">2 ⭐ (Often delayed)</option>
              <option value="1">1 ⭐ (Very delayed)</option>
             </select>
            </div>
            <div className="col-md-4 mb-3">
             <label className="form-label">Packaging</label>
             <select
              className="form-select"
              name="packaging"
              value={feedback.packaging}
              onChange={handleInputChange}
             >
              <option value="5">5 ⭐ (Excellent)</option>
              <option value="4">4 ⭐ (Very Good)</option>
              <option value="3">3 ⭐ (Good)</option>
              <option value="2">2 ⭐ (Average)</option>
              <option value="1">1 ⭐ (Poor)</option>
             </select>
            </div>
           </div>
          </div>
         </div>

         {/* Comment */}
         <div className="row mb-4">
          <div className="col-12">
           <label className="form-label">Your Review *</label>
           <textarea
            className="form-control"
            rows="5"
            placeholder="Share your detailed experience with the food quality, delivery, packaging, and overall service..."
            name="comment"
            value={feedback.comment}
            onChange={handleInputChange}
            required
           ></textarea>
           <div className="form-text">
            Please be honest and specific about your experience. Your feedback helps other users and improves service quality.
           </div>
          </div>
         </div>

         {/* Submit Button */}
         <div className="row">
          <div className="col-12">
           <button type="submit" className="btn btn-primary btn-lg">
            Submit Feedback
           </button>
          </div>
         </div>
        </form>
       </div>
      )}

      {activeTab === 'history' && (
       <div>
        <h4>Your Feedback History</h4>
        {previousFeedback.length === 0 ? (
         <div className="text-center py-5">
          <p className="text-muted">You haven't submitted any feedback yet.</p>
          <button
           className="btn btn-primary"
           onClick={() => setActiveTab('give')}
          >
           Give Your First Feedback
          </button>
         </div>
        ) : (
         <div className="row">
          {previousFeedback.map(item => (
           <div key={item.id} className="col-12 mb-4">
            <div className="card">
             <div className="card-body">
              <div className="row">
               <div className="col-md-8">
                <h5 className="card-title">{item.provider}</h5>
                <div className="mb-2">
                 <span className="badge bg-warning me-2">⭐ {item.rating}/5</span>
                 <small className="text-muted">Posted on {item.date}</small>
                </div>
                <p className="card-text">{item.comment}</p>
                <div className="row text-muted small">
                 <div className="col-md-4">
                  <strong>Food Quality:</strong> {item.foodQuality}/5
                 </div>
                 <div className="col-md-4">
                  <strong>Delivery Time:</strong> {item.deliveryTime}/5
                 </div>
                 <div className="col-md-4">
                  <strong>Packaging:</strong> {item.packaging}/5
                 </div>
                </div>
               </div>
               <div className="col-md-4 text-end">
                <button className="btn btn-outline-primary btn-sm me-2">
                 Edit
                </button>
                <button className="btn btn-outline-danger btn-sm">
                 Delete
                </button>
               </div>
              </div>
             </div>
            </div>
           </div>
          ))}
         </div>
        )}
       </div>
      )}
     </div>
    </div>
   </div>
  </div>
 );
};

export default FeedbackPage;