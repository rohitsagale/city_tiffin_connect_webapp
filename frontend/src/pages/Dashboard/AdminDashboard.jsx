import React, { useState } from 'react';

const AdminDashboard = () => {
 const [providerRequests, setProviderRequests] = useState([
  { id: 1, name: "New Tiffin Service", owner: "Raj Sharma", status: "Pending" },
  { id: 2, name: "Healthy Bites", owner: "Priya Patel", status: "Pending" }
 ]);

 const handleApprove = (id) => {
  setProviderRequests(requests =>
   requests.map(req =>
    req.id === id ? { ...req, status: "Approved" } : req
   )
  );
 };

 const handleReject = (id) => {
  setProviderRequests(requests =>
   requests.map(req =>
    req.id === id ? { ...req, status: "Rejected" } : req
   )
  );
 };

 return (
  <div className="container py-5">
   <div className="row">
    <div className="col-12">
     <div className="dashboard-card">
      <h2>Admin Dashboard</h2>
      <p className="text-muted">Manage users, providers, and platform activities</p>
     </div>
    </div>
   </div>

   {/* Stats Overview */}
   <div className="row">
    <div className="col-md-3 mb-4">
     <div className="dashboard-card text-center">
      <h3 className="text-primary">150</h3>
      <p>Total Users</p>
     </div>
    </div>
    <div className="col-md-3 mb-4">
     <div className="dashboard-card text-center">
      <h3 className="text-success">45</h3>
      <p>Active Providers</p>
     </div>
    </div>
    <div className="col-md-3 mb-4">
     <div className="dashboard-card text-center">
      <h3 className="text-warning">5</h3>
      <p>Pending Requests</p>
     </div>
    </div>
    <div className="col-md-3 mb-4">
     <div className="dashboard-card text-center">
      <h3 className="text-info">₹1,25,000</h3>
      <p>Total Revenue</p>
     </div>
    </div>
   </div>

   {/* Provider Requests */}
   <div className="row">
    <div className="col-12">
     <div className="dashboard-card">
      <h4>Provider Registration Requests</h4>
      <div className="table-responsive">
       <table className="table table-striped">
        <thead>
         <tr>
          <th>ID</th>
          <th>Service Name</th>
          <th>Owner</th>
          <th>Status</th>
          <th>Actions</th>
         </tr>
        </thead>
        <tbody>
         {providerRequests.map(request => (
          <tr key={request.id}>
           <td>{request.id}</td>
           <td>{request.name}</td>
           <td>{request.owner}</td>
           <td>
            <span className={`badge ${request.status === 'Pending' ? 'bg-warning' :
             request.status === 'Approved' ? 'bg-success' : 'bg-danger'
             }`}>
             {request.status}
            </span>
           </td>
           <td>
            {request.status === 'Pending' && (
             <>
              <button
               className="btn btn-success btn-sm me-2"
               onClick={() => handleApprove(request.id)}
              >
               Approve
              </button>
              <button
               className="btn btn-danger btn-sm"
               onClick={() => handleReject(request.id)}
              >
               Reject
              </button>
             </>
            )}
           </td>
          </tr>
         ))}
        </tbody>
       </table>
      </div>
     </div>
    </div>
   </div>

   {/* Recent Complaints */}
   <div className="row mt-4">
    <div className="col-12">
     <div className="dashboard-card">
      <h4>Recent Complaints</h4>
      <div className="list-group">
       <div className="list-group-item">
        <div className="d-flex w-100 justify-content-between">
         <div>
          <h6 className="mb-1">Late Delivery Issue</h6>
          <p className="mb-1">User: john@example.com | Provider: Mama's Kitchen</p>
         </div>
         <span className="badge bg-warning">In Progress</span>
        </div>
       </div>
       <div className="list-group-item">
        <div className="d-flex w-100 justify-content-between">
         <div>
          <h6 className="mb-1">Food Quality Complaint</h6>
          <p className="mb-1">User: priya@example.com | Provider: Spice Route</p>
         </div>
         <span className="badge bg-success">Resolved</span>
        </div>
       </div>
      </div>
     </div>
    </div>
   </div>
  </div>
 );
};

export default AdminDashboard;