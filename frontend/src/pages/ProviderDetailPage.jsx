import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProviderDetailPage = () => {
 const { id } = useParams();
 const { user } = useAuth();
 const [activeTab, setActiveTab] = useState('menu');

 // Mock provider data - in real app, fetch from API based on ID
 const provider = {
  id: 1,
  name: "Mama's Kitchen",
  cuisine: "Maharashtrian",
  area: "Kothrud",
  price: "₹2500/month",
  rating: 4.5,
  deliveryTime: "30-40 mins",
  owner: "Mrs. Sharma",
  experience: "15+ years",
  description: "Authentic Maharashtrian home-cooked meals prepared with traditional recipes and fresh ingredients. Family-run service with 15+ years of experience.",
  image: "https://via.placeholder.com/600x400?text=Mama's+Kitchen",
  contact: "+91 9876543210",
  address: "123, Kothrud Main Road, Pune",
  timings: "Lunch: 12:00 PM - 2:00 PM | Dinner: 7:00 PM - 9:00 PM"
 };

 const menu = {
  weekly: [
   { day: 'Monday', items: 'Puran Poli, Batata Bhaji, Rice, Dal, Salad' },
   { day: 'Tuesday', items: 'Masale Bhat, Aloo Sabzi, Papad, Curd' },
   { day: 'Wednesday', items: 'Varan Bhaat, Aloo Palak, Chapati, Pickle' },
   { day: 'Thursday', items: 'Sabudana Khichdi, Peanut Sabzi, Buttermilk' },
   { day: 'Friday', items: 'Fish Curry Rice, Bhindi Masala, Chapati' },
   { day: 'Saturday', items: 'Thalipeeth, Thecha, Curd' },
   { day: 'Sunday', items: 'Pav Bhaji, Jeera Rice, Raita' }
  ]
 };

 const reviews = [
  { id: 1, user: 'Raj Patel', rating: 5, comment: 'Authentic Maharashtrian taste! Feels like home food.', date: '2024-01-15' },
  { id: 2, user: 'Priya Sharma', rating: 4, comment: 'Good quality food, timely delivery. Would recommend!', date: '2024-01-10' },
  { id: 3, user: 'Amit Kumar', rating: 4.5, comment: 'Consistent taste and good packaging.', date: '2024-01-08' }
 ];

 const handleSubscribe = () => {
  if (!user) {
   alert('Please login to subscribe');
   return;
  }
  // Navigate to payment page
  window.location.href = '/payment';
 };

 return (
  <div className="container py-5">
   <div className="row">
    {/* Provider Header */}
    <div className="col-md-8">
     <div className="dashboard-card">
      <div className="row">
       <div className="col-md-4">
        <img src={provider.image} alt={provider.name} className="img-fluid rounded" />
       </div>
       <div className="col-md-8">
        <h1>{provider.name}</h1>
        <div className="mb-3">
         <span className="badge bg-primary me-2">{provider.cuisine}</span>
         <span className="badge bg-secondary me-2">{provider.area}</span>
         <span className="badge bg-warning">⭐ {provider.rating}</span>
        </div>
        <p className="text-muted">{provider.description}</p>
        <div className="row">
         <div className="col-6">
          <strong>Price:</strong> {provider.price}
         </div>
         <div className="col-6">
          <strong>Delivery:</strong> {provider.deliveryTime}
         </div>
         <div className="col-6">
          <strong>Owner:</strong> {provider.owner}
         </div>
         <div className="col-6">
          <strong>Experience:</strong> {provider.experience}
         </div>
        </div>
       </div>
      </div>
     </div>
    </div>

    {/* Subscription Box */}
    <div className="col-md-4">
     <div className="dashboard-card text-center">
      <h4>Subscribe Now</h4>
      <div className="mb-3">
       <h3 className="text-primary">{provider.price}</h3>
       <p className="text-muted">Monthly Subscription</p>
      </div>
      <div className="mb-3">
       <ul className="list-unstyled text-start">
        <li>✅ Daily 2 meals (Lunch + Dinner)</li>
        <li>✅ Freshly prepared</li>
        <li>✅ Free delivery</li>
        <li>✅ Weekly menu updates</li>
       </ul>
      </div>
      <button
       className="btn btn-primary btn-lg w-100 mb-2"
       onClick={handleSubscribe}
      >
       Subscribe Now
      </button>
      <button className="btn btn-outline-primary w-100">
       Contact Provider
      </button>
     </div>

     {/* Contact Info */}
     <div className="dashboard-card mt-4">
      <h5>Contact Information</h5>
      <p><strong>Phone:</strong> {provider.contact}</p>
      <p><strong>Address:</strong> {provider.address}</p>
      <p><strong>Timings:</strong> {provider.timings}</p>
     </div>
    </div>
   </div>

   {/* Tabs Navigation */}
   <div className="row mt-4">
    <div className="col-12">
     <ul className="nav nav-tabs">
      <li className="nav-item">
       <button
        className={`nav-link ${activeTab === 'menu' ? 'active' : ''}`}
        onClick={() => setActiveTab('menu')}
       >
        Weekly Menu
       </button>
      </li>
      <li className="nav-item">
       <button
        className={`nav-link ${activeTab === 'reviews' ? 'active' : ''}`}
        onClick={() => setActiveTab('reviews')}
       >
        Reviews & Ratings
       </button>
      </li>
      <li className="nav-item">
       <button
        className={`nav-link ${activeTab === 'gallery' ? 'active' : ''}`}
        onClick={() => setActiveTab('gallery')}
       >
        Gallery
       </button>
      </li>
     </ul>
    </div>
   </div>

   {/* Tab Content */}
   <div className="row mt-4">
    <div className="col-12">
     <div className="dashboard-card">
      {activeTab === 'menu' && (
       <div>
        <h4>Weekly Menu Plan</h4>
        <div className="table-responsive">
         <table className="table table-striped">
          <thead>
           <tr>
            <th>Day</th>
            <th>Menu Items</th>
           </tr>
          </thead>
          <tbody>
           {menu.weekly.map((dayMenu, index) => (
            <tr key={index}>
             <td><strong>{dayMenu.day}</strong></td>
             <td>{dayMenu.items}</td>
            </tr>
           ))}
          </tbody>
         </table>
        </div>
       </div>
      )}

      {activeTab === 'reviews' && (
       <div>
        <h4>Customer Reviews</h4>
        <div className="row mb-4">
         <div className="col-md-4 text-center">
          <div className="display-4 text-warning">{provider.rating}</div>
          <div className="mb-2">
           {'⭐'.repeat(5)}
          </div>
          <p>Based on {reviews.length} reviews</p>
         </div>
         <div className="col-md-8">
          <div className="progress mb-2">
           <div className="progress-bar bg-success" style={{ width: '70%' }}>5 Stars (70%)</div>
          </div>
          <div className="progress mb-2">
           <div className="progress-bar bg-info" style={{ width: '20%' }}>4 Stars (20%)</div>
          </div>
          <div className="progress mb-2">
           <div className="progress-bar bg-warning" style={{ width: '10%' }}>3 Stars (10%)</div>
          </div>
         </div>
        </div>

        <div className="row">
         {reviews.map(review => (
          <div key={review.id} className="col-md-6 mb-3">
           <div className="card">
            <div className="card-body">
             <div className="d-flex justify-content-between align-items-start mb-2">
              <h5 className="card-title">{review.user}</h5>
              <span className="badge bg-warning">⭐ {review.rating}</span>
             </div>
             <p className="card-text">{review.comment}</p>
             <small className="text-muted">Posted on {review.date}</small>
            </div>
           </div>
          </div>
         ))}
        </div>

        {user && (
         <div className="mt-4">
          <h5>Write a Review</h5>
          <div className="mb-3">
           <label className="form-label">Rating</label>
           <select className="form-select" style={{ width: '120px' }}>
            <option>5 ⭐</option>
            <option>4 ⭐</option>
            <option>3 ⭐</option>
            <option>2 ⭐</option>
            <option>1 ⭐</option>
           </select>
          </div>
          <div className="mb-3">
           <label className="form-label">Your Review</label>
           <textarea className="form-control" rows="3" placeholder="Share your experience..."></textarea>
          </div>
          <button className="btn btn-primary">Submit Review</button>
         </div>
        )}
       </div>
      )}

      {activeTab === 'gallery' && (
       <div>
        <h4>Food Gallery</h4>
        <div className="row">
         <div className="col-md-4 mb-3">
          <img src="https://via.placeholder.com/300x200?text=Thali+1" className="img-fluid rounded" alt="Thali" />
         </div>
         <div className="col-md-4 mb-3">
          <img src="https://via.placeholder.com/300x200?text=Thali+2" className="img-fluid rounded" alt="Thali" />
         </div>
         <div className="col-md-4 mb-3">
          <img src="https://via.placeholder.com/300x200?text=Thali+3" className="img-fluid rounded" alt="Thali" />
         </div>
        </div>
        <p className="text-muted text-center">More images coming soon...</p>
       </div>
      )}
     </div>
    </div>
   </div>
  </div>
 );
};

export default ProviderDetailPage;