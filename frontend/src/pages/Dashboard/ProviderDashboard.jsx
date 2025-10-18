import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const ProviderDashboard = () => {
 const { user } = useAuth();
 const [activeTab, setActiveTab] = useState('overview');

 const subscribers = [
  { id: 1, name: 'Raj Sharma', plan: 'Monthly', startDate: '2024-01-01', status: 'Active' },
  { id: 2, name: 'Priya Patel', plan: 'Weekly', startDate: '2024-01-15', status: 'Active' },
  { id: 3, name: 'Amit Kumar', plan: 'Monthly', startDate: '2024-01-10', status: 'Active' }
 ];

 const revenueData = {
  totalRevenue: '₹8,500',
  monthlyRevenue: '₹7,500',
  weeklyRevenue: '₹1,000',
  activeSubscribers: 3
 };

 const feedback = [
  { id: 1, user: 'Raj Sharma', rating: 4.5, comment: 'Great food quality!', date: '2024-01-20' },
  { id: 2, user: 'Priya Patel', rating: 5, comment: 'Loved the service!', date: '2024-01-18' }
 ];

 return (
  <div className="container py-5">
   <div className="row">
    <div className="col-12">
     <div className="dashboard-card">
      <h2>Provider Dashboard</h2>
      <p className="text-muted">Manage your tiffin service and track performance</p>
     </div>
    </div>
   </div>

   {/* Quick Stats */}
   <div className="row">
    <div className="col-md-3 mb-4">
     <div className="dashboard-card text-center">
      <h3 className="text-primary">{revenueData.activeSubscribers}</h3>
      <p>Active Subscribers</p>
     </div>
    </div>
    <div className="col-md-3 mb-4">
     <div className="dashboard-card text-center">
      <h3 className="text-success">{revenueData.totalRevenue}</h3>
      <p>Total Revenue</p>
     </div>
    </div>
    <div className="col-md-3 mb-4">
     <div className="dashboard-card text-center">
      <h3 className="text-warning">{revenueData.monthlyRevenue}</h3>
      <p>Monthly Revenue</p>
     </div>
    </div>
    <div className="col-md-3 mb-4">
     <div className="dashboard-card text-center">
      <h3 className="text-info">4.8</h3>
      <p>Average Rating</p>
     </div>
    </div>
   </div>

   {/* Tabs Navigation */}
   <div className="row">
    <div className="col-12">
     <ul className="nav nav-tabs">
      <li className="nav-item">
       <button
        className={`nav-link ${activeTab === 'overview' ? 'active' : ''}`}
        onClick={() => setActiveTab('overview')}
       >
        Overview
       </button>
      </li>
      <li className="nav-item">
       <button
        className={`nav-link ${activeTab === 'subscribers' ? 'active' : ''}`}
        onClick={() => setActiveTab('subscribers')}
       >
        Subscribers
       </button>
      </li>
      <li className="nav-item">
       <button
        className={`nav-link ${activeTab === 'feedback' ? 'active' : ''}`}
        onClick={() => setActiveTab('feedback')}
       >
        Feedback
       </button>
      </li>
      <li className="nav-item">
       <button
        className={`nav-link ${activeTab === 'menu' ? 'active' : ''}`}
        onClick={() => setActiveTab('menu')}
       >
        Menu Management
       </button>
      </li>
     </ul>
    </div>
   </div>

   {/* Tab Content */}
   <div className="row mt-4">
    <div className="col-12">
     <div className="dashboard-card">
      {activeTab === 'overview' && (
       <div>
        <h4>Business Overview</h4>
        <div className="row">
         <div className="col-md-6">
          <h5>Recent Activity</h5>
          <div className="list-group">
           <div className="list-group-item">
            <div className="d-flex w-100 justify-content-between">
             <h6 className="mb-1">New subscription from Amit Kumar</h6>
             <small>2 days ago</small>
            </div>
           </div>
           <div className="list-group-item">
            <div className="d-flex w-100 justify-content-between">
             <h6 className="mb-1">Received 5-star rating from Priya Patel</h6>
             <small>3 days ago</small>
            </div>
           </div>
          </div>
         </div>
         <div className="col-md-6">
          <h5>Revenue Chart</h5>
          <div className="text-center p-4 bg-light rounded">
           <p className="text-muted">Revenue visualization would appear here</p>
           <div className="mt-3">
            <div className="d-flex justify-content-between mb-2">
             <span>This Month</span>
             <strong>{revenueData.monthlyRevenue}</strong>
            </div>
            <div className="d-flex justify-content-between">
             <span>This Week</span>
             <strong>{revenueData.weeklyRevenue}</strong>
            </div>
           </div>
          </div>
         </div>
        </div>
       </div>
      )}

      {activeTab === 'subscribers' && (
       <div>
        <h4>Current Subscribers</h4>
        <div className="table-responsive">
         <table className="table table-striped">
          <thead>
           <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Plan</th>
            <th>Start Date</th>
            <th>Status</th>
            <th>Actions</th>
           </tr>
          </thead>
          <tbody>
           {subscribers.map(sub => (
            <tr key={sub.id}>
             <td>{sub.id}</td>
             <td>{sub.name}</td>
             <td>{sub.plan}</td>
             <td>{sub.startDate}</td>
             <td>
              <span className="badge bg-success">{sub.status}</span>
             </td>
             <td>
              <button className="btn btn-sm btn-outline-primary me-2">
               View Details
              </button>
              <button className="btn btn-sm btn-outline-warning">
               Send Message
              </button>
             </td>
            </tr>
           ))}
          </tbody>
         </table>
        </div>
       </div>
      )}

      {activeTab === 'feedback' && (
       <div>
        <h4>Customer Feedback</h4>
        <div className="row">
         {feedback.map(item => (
          <div key={item.id} className="col-md-6 mb-3">
           <div className="card">
            <div className="card-body">
             <div className="d-flex justify-content-between align-items-start mb-2">
              <h5 className="card-title">{item.user}</h5>
              <span className="badge bg-warning">⭐ {item.rating}</span>
             </div>
             <p className="card-text">{item.comment}</p>
             <small className="text-muted">Posted on {item.date}</small>
            </div>
           </div>
          </div>
         ))}
        </div>
        <div className="mt-3">
         <h5>Average Rating: 4.8/5</h5>
         <div className="progress mb-2">
          <div className="progress-bar bg-success" style={{ width: '90%' }}>5 Stars (90%)</div>
         </div>
         <div className="progress mb-2">
          <div className="progress-bar bg-info" style={{ width: '8%' }}>4 Stars (8%)</div>
         </div>
         <div className="progress mb-2">
          <div className="progress-bar bg-warning" style={{ width: '2%' }}>3 Stars (2%)</div>
         </div>
        </div>
       </div>
      )}

      {activeTab === 'menu' && (
       <div>
        <h4>Menu Management</h4>
        <div className="row">
         <div className="col-md-8">
          <div className="card">
           <div className="card-header">
            <h5 className="mb-0">Current Menu</h5>
           </div>
           <div className="card-body">
            <div className="mb-3">
             <strong>Monday:</strong> Dal Rice, Sabji, Roti, Salad
            </div>
            <div className="mb-3">
             <strong>Tuesday:</strong> Rajma Rice, Sabji, Roti, Salad
            </div>
            <div className="mb-3">
             <strong>Wednesday:</strong> Chole Rice, Sabji, Roti, Salad
            </div>
            <div className="mb-3">
             <strong>Thursday:</strong> Kadhi Rice, Sabji, Roti, Salad
            </div>
            <div className="mb-3">
             <strong>Friday:</strong> Fish Curry Rice, Sabji, Roti, Salad
            </div>
           </div>
          </div>
         </div>
         <div className="col-md-4">
          <div className="card">
           <div className="card-header">
            <h5 className="mb-0">Update Menu</h5>
           </div>
           <div className="card-body">
            <div className="mb-3">
             <label className="form-label">Select Day</label>
             <select className="form-select">
              <option>Monday</option>
              <option>Tuesday</option>
              <option>Wednesday</option>
              <option>Thursday</option>
              <option>Friday</option>
              <option>Saturday</option>
              <option>Sunday</option>
             </select>
            </div>
            <div className="mb-3">
             <label className="form-label">Menu Items</label>
             <textarea className="form-control" rows="3" placeholder="Enter menu items..."></textarea>
            </div>
            <button className="btn btn-primary w-100">Update Menu</button>
           </div>
          </div>
         </div>
        </div>
       </div>
      )}
     </div>
    </div>
   </div>
  </div>
 );
};

export default ProviderDashboard;