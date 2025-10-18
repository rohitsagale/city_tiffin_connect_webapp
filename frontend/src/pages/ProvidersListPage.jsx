import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ProviderCard from '../components/home/ProviderCard';

const ProvidersListPage = () => {
 const [filters, setFilters] = useState({
  priceRange: '',
  cuisine: '',
  location: '',
  rating: ''
 });

 const providers = [
  {
   id: 1,
   name: "Mama's Kitchen",
   cuisine: "Maharashtrian",
   area: "Kothrud",
   price: "₹2500/month",
   rating: 4.5,
   deliveryTime: "30-40 mins",
   image: "https://via.placeholder.com/300x200?text=Mama's+Kitchen"
  },
  {
   id: 2,
   name: "Spice Route",
   cuisine: "North Indian",
   area: "FC Road",
   price: "₹2800/month",
   rating: 4.8,
   deliveryTime: "25-35 mins",
   image: "https://via.placeholder.com/300x200?text=Spice+Route"
  },
  {
   id: 3,
   name: "South Delight",
   cuisine: "South Indian",
   area: "Shivajinagar",
   price: "₹2200/month",
   rating: 4.3,
   deliveryTime: "35-45 mins",
   image: "https://via.placeholder.com/300x200?text=South+Delight"
  },
  {
   id: 4,
   name: "Punjabi Dhaba",
   cuisine: "Punjabi",
   area: "Hadapsar",
   price: "₹3000/month",
   rating: 4.7,
   deliveryTime: "40-50 mins",
   image: "https://via.placeholder.com/300x200?text=Punjabi+Dhaba"
  },
  {
   id: 5,
   name: "Gujarati Thali",
   cuisine: "Gujarati",
   area: "Kothrud",
   price: "₹2600/month",
   rating: 4.4,
   deliveryTime: "30-40 mins",
   image: "https://via.placeholder.com/300x200?text=Gujarati+Thali"
  },
  {
   id: 6,
   name: "Bengali Kitchen",
   cuisine: "Bengali",
   area: "FC Road",
   price: "₹2700/month",
   rating: 4.6,
   deliveryTime: "35-45 mins",
   image: "https://via.placeholder.com/300x200?text=Bengali+Kitchen"
  }
 ];

 const handleFilterChange = (e) => {
  setFilters({
   ...filters,
   [e.target.name]: e.target.value
  });
 };

 const clearFilters = () => {
  setFilters({
   priceRange: '',
   cuisine: '',
   location: '',
   rating: ''
  });
 };

 return (
  <div className="container py-5">
   <div className="row">
    <div className="col-12">
     <h1 className="text-center mb-4">Find Tiffin Services</h1>
     <p className="text-center text-muted mb-5">
      Discover the best home-cooked meal services in your area
     </p>
    </div>
   </div>

   {/* Filters Section */}
   <div className="row mb-5">
    <div className="col-12">
     <div className="dashboard-card">
      <div className="row g-3">
       <div className="col-md-3">
        <label className="form-label">Price Range</label>
        <select
         className="form-select"
         name="priceRange"
         value={filters.priceRange}
         onChange={handleFilterChange}
        >
         <option value="">All Prices</option>
         <option value="2000-2500">₹2000 - ₹2500</option>
         <option value="2500-3000">₹2500 - ₹3000</option>
         <option value="3000+">₹3000+</option>
        </select>
       </div>
       <div className="col-md-3">
        <label className="form-label">Cuisine Type</label>
        <select
         className="form-select"
         name="cuisine"
         value={filters.cuisine}
         onChange={handleFilterChange}
        >
         <option value="">All Cuisines</option>
         <option value="maharashtrian">Maharashtrian</option>
         <option value="north-indian">North Indian</option>
         <option value="south-indian">South Indian</option>
         <option value="punjabi">Punjabi</option>
         <option value="gujarati">Gujarati</option>
         <option value="bengali">Bengali</option>
        </select>
       </div>
       <div className="col-md-3">
        <label className="form-label">Location</label>
        <select
         className="form-select"
         name="location"
         value={filters.location}
         onChange={handleFilterChange}
        >
         <option value="">All Areas</option>
         <option value="kothrud">Kothrud</option>
         <option value="fc-road">FC Road</option>
         <option value="shivajinagar">Shivajinagar</option>
         <option value="hadapsar">Hadapsar</option>
        </select>
       </div>
       <div className="col-md-3">
        <label className="form-label">Minimum Rating</label>
        <select
         className="form-select"
         name="rating"
         value={filters.rating}
         onChange={handleFilterChange}
        >
         <option value="">All Ratings</option>
         <option value="4.5">4.5+ Stars</option>
         <option value="4.0">4.0+ Stars</option>
         <option value="3.5">3.5+ Stars</option>
         <option value="3.0">3.0+ Stars</option>
        </select>
       </div>
       <div className="col-12">
        <div className="d-flex gap-2">
         <button className="btn btn-primary">Apply Filters</button>
         <button className="btn btn-outline-secondary" onClick={clearFilters}>
          Clear Filters
         </button>
        </div>
       </div>
      </div>
     </div>
    </div>
   </div>

   {/* Results Count */}
   <div className="row mb-4">
    <div className="col-12">
     <div className="d-flex justify-content-between align-items-center">
      <h4>Found {providers.length} Tiffin Services</h4>
      <div className="d-flex gap-2">
       <select className="form-select" style={{ width: 'auto' }}>
        <option>Sort by: Rating</option>
        <option>Sort by: Price Low to High</option>
        <option>Sort by: Price High to Low</option>
        <option>Sort by: Delivery Time</option>
       </select>
      </div>
     </div>
    </div>
   </div>

   {/* Providers Grid */}
   <div className="row">
    {providers.map(provider => (
     <div key={provider.id} className="col-md-6 col-lg-4 mb-4">
      <ProviderCard provider={provider} />
     </div>
    ))}
   </div>

   {/* Load More */}
   <div className="row mt-5">
    <div className="col-12 text-center">
     <button className="btn btn-outline-primary btn-lg">
      Load More Providers
     </button>
    </div>
   </div>
  </div>
 );
};

export default ProvidersListPage;