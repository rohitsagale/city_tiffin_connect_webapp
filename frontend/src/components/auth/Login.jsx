import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
 const [formData, setFormData] = useState({
  email: '',
  password: '',
  role: 'user'
 });
 const { login, loading } = useAuth();
 const navigate = useNavigate();

 const handleChange = (e) => {
  setFormData({
   ...formData,
   [e.target.name]: e.target.value
  });
 };

 const handleSubmit = async (e) => {
  e.preventDefault();
  await login(formData.email, formData.password, formData.role);

  // Redirect based on role
  if (formData.role === 'user') {
   navigate('/user-dashboard');
  } else if (formData.role === 'provider') {
   navigate('/provider-dashboard');
  } else {
   navigate('/admin-dashboard');
  }
 };

 return (
  <div className="container py-5">
   <div className="row justify-content-center">
    <div className="col-md-6 col-lg-5">
     <div className="dashboard-card">
      <h2 className="text-center mb-4">Welcome Back</h2>
      <form onSubmit={handleSubmit}>
       <div className="mb-3">
        <label className="form-label">Select Role</label>
        <select
         className="form-select"
         name="role"
         value={formData.role}
         onChange={handleChange}
         required
        >
         <option value="user">User</option>
         <option value="provider">Provider</option>
         <option value="admin">Admin</option>
        </select>
       </div>

       <div className="mb-3">
        <label className="form-label">Email Address</label>
        <input
         type="email"
         className="form-control"
         name="email"
         value={formData.email}
         onChange={handleChange}
         required
        />
       </div>

       <div className="mb-4">
        <label className="form-label">Password</label>
        <input
         type="password"
         className="form-control"
         name="password"
         value={formData.password}
         onChange={handleChange}
         required
        />
       </div>

       <button
        type="submit"
        className="btn btn-primary w-100 py-2"
        disabled={loading}
       >
        {loading ? 'Signing In...' : 'Sign In'}
       </button>
      </form>

      <div className="text-center mt-3">
       <p>Don't have an account? <Link to="/register">Register here</Link></p>
      </div>
     </div>
    </div>
   </div>
  </div>
 );
};

export default Login;