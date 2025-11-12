import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
 const [activeTab, setActiveTab] = useState('user');
 const [formData, setFormData] = useState({
  // Common fields
  email: '',
  password: '',
  confirmPassword: '',
  phone: '',
  address: '',

  // User specific
  firstName: '',
  middleName: '',
  lastName: '',

  // Provider specific
  businessName: '',
  ownerFirstName: '',
  ownerMiddleName: '',
  ownerLastName: '',
  cuisineType: '',
  experience: '',
  licenseNumber: '',
  priceRange: ''
 });

 const navigate = useNavigate();

 const handleChange = (e) => {
  setFormData({
   ...formData,
   [e.target.name]: e.target.value
  });
 };

 const handleSubmit = (e) => {
  e.preventDefault();

  if (formData.password !== formData.confirmPassword) {
   alert('Passwords do not match');
   return;
  }

  // In real app, register user via API
  console.log('Registration data:', { ...formData, role: activeTab });
  alert('Registration successful! Please login.');
  navigate('/login');
 };

 return (
  <div className="container py-5">
   <div className="row justify-content-center">
    <div className="col-md-8 col-lg-6">
     <div className="dashboard-card">
      <h2 className="text-center mb-4">Create Your Account</h2>

      {/* Role Selection Tabs */}
      <ul className="nav nav-pills nav-fill mb-4">
       <li className="nav-item">
        <button
         className={`nav-link ${activeTab === 'user' ? 'active' : ''}`}
         onClick={() => setActiveTab('user')}
        >
         👤 User Account
        </button>
       </li>
       <li className="nav-item">
        <button
         className={`nav-link ${activeTab === 'provider' ? 'active' : ''}`}
         onClick={() => setActiveTab('provider')}
        >
         🍱 Provider Account
        </button>
       </li>
      </ul>

      <form onSubmit={handleSubmit}>
       {/* User Specific Fields */}
       {activeTab === 'user' && (
        <div className="row">
         <div className="col-md-4 mb-3">
          <label className="form-label">First Name *</label>
          <input
           type="text"
           className="form-control"
           name="firstName"
           value={formData.firstName}
           onChange={handleChange}
           required
          />
         </div>
         <div className="col-md-4 mb-3">
          <label className="form-label">Middle Name</label>
          <input
           type="text"
           className="form-control"
           name="middleName"
           value={formData.middleName}
           onChange={handleChange}
          />
         </div>
         <div className="col-md-4 mb-3">
          <label className="form-label">Last Name *</label>
          <input
           type="text"
           className="form-control"
           name="lastName"
           value={formData.lastName}
           onChange={handleChange}
           required
          />
         </div>
        </div>
       )}

       {/* Provider Specific Fields */}
       {activeTab === 'provider' && (
        <div className="row">
         <div className="col-12 mb-3">
          <label className="form-label">Business Name *</label>
          <input
           type="text"
           className="form-control"
           name="businessName"
           value={formData.businessName}
           onChange={handleChange}
           required
          />
         </div>
         <div className="col-md-4 mb-3">
          <label className="form-label">Owner First Name *</label>
          <input
           type="text"
           className="form-control"
           name="ownerFirstName"
           value={formData.ownerFirstName}
           onChange={handleChange}
           required
          />
         </div>
         <div className="col-md-4 mb-3">
          <label className="form-label">Owner Middle Name</label>
          <input
           type="text"
           className="form-control"
           name="ownerMiddleName"
           value={formData.ownerMiddleName}
           onChange={handleChange}
          />
         </div>
         <div className="col-md-4 mb-3">
          <label className="form-label">Owner Last Name *</label>
          <input
           type="text"
           className="form-control"
           name="ownerLastName"
           value={formData.ownerLastName}
           onChange={handleChange}
           required
          />
         </div>
         <div className="col-md-6 mb-3">
          <label className="form-label">Cuisine Type *</label>
          <select
           className="form-select"
           name="cuisineType"
           value={formData.cuisineType}
           onChange={handleChange}
           required
          >
           <option value="">Select Cuisine</option>
           <option value="maharashtrian">Maharashtrian</option>
           <option value="north-indian">North Indian</option>
           <option value="south-indian">South Indian</option>
           <option value="punjabi">Punjabi</option>
           <option value="gujarati">Gujarati</option>
           <option value="multi-cuisine">Multi-Cuisine</option>
          </select>
         </div>
         <div className="col-md-6 mb-3">
          <label className="form-label">Years of Experience</label>
          <input
           type="number"
           className="form-control"
           name="experience"
           value={formData.experience}
           onChange={handleChange}
          />
         </div>
         <div className="col-md-6 mb-3">
          <label className="form-label">FSSAI License Number</label>
          <input
           type="text"
           className="form-control"
           name="licenseNumber"
           value={formData.licenseNumber}
           onChange={handleChange}
          />
         </div>
         <div className="col-md-6 mb-3">
          <label className="form-label">Price Range (Monthly)</label>
          <select
           className="form-select"
           name="priceRange"
           value={formData.priceRange}
           onChange={handleChange}
          >
           <option value="">Select Price Range</option>
           <option value="2000-2500">₹2000 - ₹2500</option>
           <option value="2500-3000">₹2500 - ₹3000</option>
           <option value="3000-3500">₹3000 - ₹3500</option>
           <option value="3500+">₹3500+</option>
          </select>
         </div>
        </div>
       )}

       {/* Common Fields */}
       <div className="row">
        <div className="col-md-6 mb-3">
         <label className="form-label">Email Address *</label>
         <input
          type="email"
          className="form-control"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
         />
        </div>
        <div className="col-md-6 mb-3">
         <label className="form-label">Phone Number *</label>
         <input
          type="tel"
          className="form-control"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
         />
        </div>
       </div>

       <div className="row">
        <div className="col-12 mb-3">
         <label className="form-label">Address *</label>
         <textarea
          className="form-control"
          rows="3"
          name="address"
          value={formData.address}
          onChange={handleChange}
          required
         ></textarea>
        </div>
       </div>

       {/* Password Fields */}
       <div className="row">
        <div className="col-md-6 mb-3">
         <label className="form-label">Password *</label>
         <input
          type="password"
          className="form-control"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
         />
        </div>
        <div className="col-md-6 mb-4">
         <label className="form-label">Confirm Password *</label>
         <input
          type="password"
          className="form-control"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
         />
        </div>
       </div>

       <button type="submit" className="btn btn-primary w-100 py-2">
        Create Account
       </button>
      </form>

      <div className="text-center mt-3">
       <p>Already have an account? <Link to="/login">Login here</Link></p>
      </div>

      {/* Additional Info based on role */}
      <div className="mt-4 p-3 bg-light rounded">
       {activeTab === 'user' ? (
        <div>
         <h6>👤 User Account Benefits:</h6>
         <ul className="list-unstyled small">
          <li>✅ Browse and subscribe to multiple tiffin services</li>
          <li>✅ Give feedback and ratings</li>
          <li>✅ Manage your subscriptions easily</li>
          <li>✅ 24/7 customer support</li>
         </ul>
        </div>
       ) : (
        <div>
         <h6>🍱 Provider Account Benefits:</h6>
         <ul className="list-unstyled small">
          <li>✅ Reach more customers in your area</li>
          <li>✅ Manage subscriptions and payments easily</li>
          <li>✅ Get customer feedback and ratings</li>
          <li>✅ Business analytics and insights</li>
         </ul>
        </div>
       )}
      </div>
     </div>
    </div>
   </div>
  </div>
 );
};

export default Register;