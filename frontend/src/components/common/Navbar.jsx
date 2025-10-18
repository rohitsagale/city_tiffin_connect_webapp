import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
 const { user, logout } = useAuth();
 const navigate = useNavigate();

 const handleLogout = () => {
  logout();
  navigate('/');
 };

 return (
  <nav className="navbar navbar-expand-lg navbar-light">
   <div className="container">
    <Link className="navbar-brand" to="/">
     🍱 City Tiffin Connect
    </Link>

    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
     <span className="navbar-toggler-icon"></span>
    </button>

    <div className="collapse navbar-collapse" id="navbarNav">
     <ul className="navbar-nav me-auto">
      <li className="nav-item">
       <Link className="nav-link" to="/">Home</Link>
      </li>
      <li className="nav-item">
       <Link className="nav-link" to="/providers">Providers</Link>
      </li>
      {user && user.role === 'user' && (
       <>
        <li className="nav-item">
         <Link className="nav-link" to="/feedback">Feedback</Link>
        </li>
        <li className="nav-item">
         <Link className="nav-link" to="/complaint">Complaint</Link>
        </li>
       </>
      )}
     </ul>

     <ul className="navbar-nav">
      {user ? (
       <>
        <li className="nav-item dropdown">
         <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown">
          👋 Welcome, {user.name}
         </a>
         <ul className="dropdown-menu">
          <li>
           <Link className="dropdown-item" to={`/${user.role}-dashboard`}>
            Dashboard
           </Link>
          </li>
          <li><hr className="dropdown-divider" /></li>
          <li>
           <button className="dropdown-item" onClick={handleLogout}>
            Logout
           </button>
          </li>
         </ul>
        </li>
       </>
      ) : (
       <>
        <li className="nav-item">
         <Link className="nav-link" to="/login">Login</Link>
        </li>
        <li className="nav-item">
         <Link className="btn btn-primary ms-2" to="/register">Register</Link>
        </li>
       </>
      )}
     </ul>
    </div>
   </div>
  </nav>
 );
};

export default Navbar;