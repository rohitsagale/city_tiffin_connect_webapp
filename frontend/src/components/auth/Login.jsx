import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
 const [formData, setFormData] = useState({
  email: '',
  password: '',
 });
 const [loading, setLoading] = useState(false);
 const [error, setError] = useState('');
 const { login } = useAuth();
 const navigate = useNavigate();

 const handleChange = (e) => {
  setFormData({
   ...formData,
   [e.target.name]: e.target.value
  });
  // Clear error when user starts typing
  if (error) setError('');
 };

 const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError('');

  try {
   const result = await login(formData.email, formData.password);
   
   if (result.success) {
    // Get user data from result or context
    const user = result.data?.user;
    
    // Redirect based on user role
    if (user?.role === 'user') {
     navigate('/user-dashboard');
    } else if (user?.role === 'provider') {
     navigate('/provider-dashboard');
    } else if (user?.role === 'admin') {
     navigate('/admin-dashboard');
    } else {
     // Default redirect if role is not specified
     navigate('/dashboard');
    }
   } else {
    setError(result.message || 'Login failed. Please try again.');
   }
  } catch (err) {
   setError('An error occurred during login. Please try again.');
   console.error('Login error:', err);
  } finally {
   setLoading(false);
  }
 };

 return (
  <div className="container py-5">
   <div className="row justify-content-center">
    <div className="col-md-6 col-lg-5">
     <div className="dashboard-card">
      <h2 className="text-center mb-4">Welcome Back</h2>
      
      {/* Error Message */}
      {error && (
       <div className="alert alert-danger" role="alert">
        {error}
       </div>
      )}

      <form onSubmit={handleSubmit}>
       <div className="mb-3">
        <label className="form-label">Email Address</label>
        <input
         type="email"
         className="form-control"
         name="email"
         value={formData.email}
         onChange={handleChange}
         required
         disabled={loading}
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
         disabled={loading}
        />
       </div>

       <button
        type="submit"
        className="btn btn-primary w-100 py-2"
        disabled={loading}
       >
        {loading ? (
         <>
          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
          Signing In...
         </>
        ) : (
         'Sign In'
        )}
       </button>
      </form>

      <div className="text-center mt-3">
       <p>
        Don't have an account? <Link to="/register">Register here</Link>
       </p>
       <p>
        <Link to="/forgot-password">Forgot your password?</Link>
       </p>
      </div>

      {/* Additional Info */}
      <div className="mt-4 p-3 bg-light rounded">
       <h6>Demo Accounts:</h6>
       <ul className="list-unstyled small">
        <li><strong>User:</strong> user@example.com / password</li>
        <li><strong>Provider:</strong> provider@example.com / password</li>
        <li><strong>Admin:</strong> admin@example.com / password</li>
       </ul>
      </div>
     </div>
    </div>
   </div>
  </div>
 );
};

export default Login;