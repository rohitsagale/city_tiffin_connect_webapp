import React from 'react';
import { Link } from 'react-router-dom';
import SearchBar from '../components/home/SearchBar';
import ProviderCard from '../components/home/ProviderCard';

const HomePage = () => {
 const topProviders = [
  {
   id: 1,
   name: "Mama's Kitchen",
   cuisine: "Maharashtrian",
   area: "Kothrud",
   price: "₹2500/month",
   rating: 4.5,
   image: "https://via.placeholder.com/300x200?text=Mama's+Kitchen"
  },
  {
   id: 2,
   name: "Spice Route",
   cuisine: "North Indian",
   area: "FC Road",
   price: "₹2800/month",
   rating: 4.8,
   image: "https://via.placeholder.com/300x200?text=Spice+Route"
  },
  {
   id: 3,
   name: "South Delight",
   cuisine: "South Indian",
   area: "Shivajinagar",
   price: "₹2200/month",
   rating: 4.3,
   image: "https://via.placeholder.com/300x200?text=South+Delight"
  }
 ];

 return (
  <div>
   {/* Hero Section */}
   <section className="hero-section">
    <div className="container">
     <h1>Fresh Home-Cooked Meals Delivered Daily</h1>
     <p className="lead">Discover the best tiffin services in your city. Healthy, hygienic, and homemade food just for you.</p>
     <Link to="/providers" className="btn btn-success btn-lg me-3">
      Find Tiffin Services
     </Link>
     <Link to="/register" className="btn btn-outline-light btn-lg">
      Become a Provider
     </Link>
    </div>
   </section>

   {/* Search Section */}
   <div className="container">
    <div className="search-container">
     <SearchBar />
    </div>
   </div>

   {/* Top Providers Section */}
   <section className="py-5">
    <div className="container">
     <h2 className="text-center mb-5">Featured Tiffin Services</h2>
     <div className="row">
      {topProviders.map(provider => (
       <div key={provider.id} className="col-md-4 mb-4">
        <ProviderCard provider={provider} />
       </div>
      ))}
     </div>
     <div className="text-center mt-4">
      <Link to="/providers" className="btn btn-primary">
       View All Providers
      </Link>
     </div>
    </div>
   </section>

   {/* Features Section */}
   <section className="py-5 bg-light">
    <div className="container">
     <div className="row text-center">
      <div className="col-md-4 mb-4">
       <div className="dashboard-card h-100">
        <h3>🍽️ Fresh Food</h3>
        <p>Daily prepared meals with fresh ingredients and traditional recipes.</p>
       </div>
      </div>
      <div className="col-md-4 mb-4">
       <div className="dashboard-card h-100">
        <h3>🚚 Fast Delivery</h3>
        <p>Timely delivery to your doorstep with proper packaging and hygiene.</p>
       </div>
      </div>
      <div className="col-md-4 mb-4">
       <div className="dashboard-card h-100">
        <h3>💰 Affordable</h3>
        <p>Budget-friendly monthly subscriptions with flexible plans.</p>
       </div>
      </div>
     </div>
    </div>
   </section>
  </div>
 );
};

export default HomePage;