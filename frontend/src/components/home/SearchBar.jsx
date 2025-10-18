import React, { useState } from 'react';

const SearchBar = () => {
 const [searchTerm, setSearchTerm] = useState('');
 const [area, setArea] = useState('');
 const [cuisine, setCuisine] = useState('');

 const handleSearch = (e) => {
  e.preventDefault();
  // Implement search functionality
  console.log('Search:', { searchTerm, area, cuisine });
 };

 return (
  <form onSubmit={handleSearch}>
   <div className="row g-3">
    <div className="col-md-4">
     <input
      type="text"
      className="form-control form-control-lg"
      placeholder="Search tiffin services..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
     />
    </div>
    <div className="col-md-3">
     <select
      className="form-select form-select-lg"
      value={area}
      onChange={(e) => setArea(e.target.value)}
     >
      <option value="">Select Area</option>
      <option value="kothrud">Kothrud</option>
      <option value="fc-road">FC Road</option>
      <option value="shivajinagar">Shivajinagar</option>
      <option value="hadapsar">Hadapsar</option>
     </select>
    </div>
    <div className="col-md-3">
     <select
      className="form-select form-select-lg"
      value={cuisine}
      onChange={(e) => setCuisine(e.target.value)}
     >
      <option value="">Select Cuisine</option>
      <option value="maharashtrian">Maharashtrian</option>
      <option value="north-indian">North Indian</option>
      <option value="south-indian">South Indian</option>
      <option value="punjabi">Punjabi</option>
     </select>
    </div>
    <div className="col-md-2">
     <button type="submit" className="btn btn-primary btn-lg w-100">
      Search
     </button>
    </div>
   </div>
  </form>
 );
};

export default SearchBar;