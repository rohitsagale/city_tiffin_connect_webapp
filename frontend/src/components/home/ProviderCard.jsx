import React from 'react';
import { Link } from 'react-router-dom';

const ProviderCard = ({ provider }) => {
 return (
  <div className="card provider-card h-100">
   <img src={provider.image} className="card-img-top" alt={provider.name} />
   <div className="card-body d-flex flex-column">
    <h5 className="card-title">{provider.name}</h5>
    <p className="card-text">
     <strong>Cuisine:</strong> {provider.cuisine}<br />
     <strong>Area:</strong> {provider.area}<br />
     <strong>Price:</strong> {provider.price}
    </p>
    <div className="mt-auto">
     <div className="d-flex justify-content-between align-items-center mb-3">
      <span className="badge bg-success">
       ⭐ {provider.rating}/5
      </span>
     </div>
     <div className="d-grid gap-2">
      <Link
       to={`/provider/${provider.id}`}
       className="btn btn-outline-primary"
      >
       View Details
      </Link>
      <button className="btn btn-success">
       Subscribe Now
      </button>
     </div>
    </div>
   </div>
  </div>
 );
};

export default ProviderCard;