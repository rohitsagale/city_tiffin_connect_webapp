import React from 'react';

const Footer = () => {
 return (
  <footer className="footer">
   <div className="container">
    <div className="row">
     <div className="col-md-4">
      <h5>🍱 City Tiffin Connect</h5>
      <p>Connecting you with the best tiffin services in your city. Fresh, homemade food delivered daily.</p>
     </div>
     <div className="col-md-2">
      <h5>Quick Links</h5>
      <ul className="list-unstyled">
       <li><a href="/" className="text-light text-decoration-none">Home</a></li>
       <li><a href="/providers" className="text-light text-decoration-none">Providers</a></li>
       <li><a href="/about" className="text-light text-decoration-none">About</a></li>
      </ul>
     </div>
     <div className="col-md-3">
      <h5>Contact Info</h5>
      <ul className="list-unstyled">
       <li>📞 +91 9876543210</li>
       <li>✉️ info@citytiffin.com</li>
       <li>📍 Pune, Maharashtra</li>
      </ul>
     </div>
     <div className="col-md-3">
      <h5>Follow Us</h5>
      <div className="social-links">
       <a href="#" className="text-light me-3">📘 Facebook</a>
       <a href="#" className="text-light me-3">📷 Instagram</a>
       <a href="#" className="text-light">🐦 Twitter</a>
      </div>
     </div>
    </div>
    <hr className="my-4" />
    <div className="text-center">
     <p>&copy; 2025 City Tiffin Connect. All rights reserved.</p>
    </div>
   </div>
  </footer>
 );
};

export default Footer;