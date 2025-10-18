import React from 'react';
import { useAuth } from '../../context/AuthContext';

const UserDashboard = () => {
 const { user } = useAuth();

 const activeSubscriptions = [
  {
   id: 1,
   provider: "Mama's Kitchen",
   plan: "Monthly",
   price: "₹2500",
   status: "Active",
   startDate: "2024-01-01",
   endDate: "2024-01-31"
  }
 ];

 return (
  <div className="container py-5">
   <div className="row">
    <div className="col-12">
     <div className="dashboard-card">
      <h2>User Dashboard</h2>
      <p className="text-muted">Welcome back, {user?.name}!</p>
     </div>
    </div>
   </div>

   <div className="row">
    {/* Active Subscriptions */}
    <div className="col-md-8">
     <div className="dashboard-card">
      <h4>Active Subscriptions</h4>
      {activeSubscriptions.map(sub => (
       <div key={sub.id} className="card mb-3">
        <div className="card-body">
         <div className="row">
          <div className="col-md-6">
           <h5>{sub.provider}</h5>
           <p className="mb-1"><strong>Plan:</strong> {sub.plan}</p>
           <p className="mb-1"><strong>Price:</strong> {sub.price}</p>
          </div>
          <div className="col-md-6">
           <p className="mb-1"><strong>Status:</strong>
            <span className="badge bg-success ms-2">{sub.status}</span>
           </p>
           <p className="mb-1"><strong>Start Date:</strong> {sub.startDate}</p>
           <p className="mb-0"><strong>End Date:</strong> {sub.endDate}</p>
          </div>
         </div>
        </div>
       </div>
      ))}
     </div>
    </div>

    {/* Quick Stats */}
    <div className="col-md-4">
     <div className="dashboard-card text-center mb-4">
      <h3>1</h3>
      <p className="text-muted">Active Subscriptions</p>
     </div>

     <div className="dashboard-card text-center mb-4">
      <h3>₹2500</h3>
      <p className="text-muted">Monthly Spending</p>
     </div>

     <div className="dashboard-card text-center">
      <h3>4.5</h3>
      <p className="text-muted">Average Rating Given</p>
     </div>
    </div>
   </div>

   {/* Recent Activity */}
   <div className="row mt-4">
    <div className="col-12">
     <div className="dashboard-card">
      <h4>Recent Activity</h4>
      <div className="list-group">
       <div className="list-group-item">
        <div className="d-flex w-100 justify-content-between">
         <h6 className="mb-1">Subscription renewed with Mama's Kitchen</h6>
         <small>2 days ago</small>
        </div>
       </div>
       <div className="list-group-item">
        <div className="d-flex w-100 justify-content-between">
         <h6 className="mb-1">Feedback submitted for Spice Route</h6>
         <small>1 week ago</small>
        </div>
       </div>
      </div>
     </div>
    </div>
   </div>
  </div>
 );
};

export default UserDashboard;