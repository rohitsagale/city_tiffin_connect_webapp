import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const ComplaintPage = () => {
 const { user } = useAuth();
 const [activeTab, setActiveTab] = useState('submit');
 const [complaint, setComplaint] = useState({
  providerId: '',
  type: '',
  subject: '',
  description: '',
  priority: 'medium',
  expectedResolution: ''
 });

 // Mock data
 const userSubscriptions = [
  { id: 1, provider: "Mama's Kitchen", status: "Active" },
  { id: 2, provider: "Spice Route", status: "Completed" }
 ];

 const complaintTypes = [
  'Food Quality Issue',
  'Delivery Problem',
  'Payment Issue',
  'Service Behavior',
  'Hygiene Concern',
  'Menu Issue',
  'Other'
 ];

 const previousComplaints = [
  {
   id: 1,
   provider: "Spice Route",
   type: "Delivery Problem",
   subject: "Late delivery multiple times",
   status: "Resolved",
   date: "2024-01-10",
   resolution: "Provider apologized and offered discount on next subscription."
  },
  {
   id: 2,
   provider: "Mama's Kitchen",
   type: "Food Quality Issue",
   subject: "Food was cold",
   status: "In Progress",
   date: "2024-01-18"
  }
 ];

 const handleSubmitComplaint = (e) => {
  e.preventDefault();
  if (!user) {
   alert('Please login to submit a complaint');
   return;
  }

  if (!complaint.providerId || !complaint.type || !complaint.subject) {
   alert('Please fill all required fields');
   return;
  }

  // In real app, submit to API
  console.log('Submitting complaint:', complaint);
  alert('Complaint submitted successfully! We will get back to you within 24 hours.');

  // Reset form
  setComplaint({
   providerId: '',
   type: '',
   subject: '',
   description: '',
   priority: 'medium',
   expectedResolution: ''
  });
 };

 const handleInputChange = (e) => {
  setComplaint({
   ...complaint,
   [e.target.name]: e.target.value
  });
 };

 const getStatusBadge = (status) => {
  const statusConfig = {
   'Resolved': 'bg-success',
   'In Progress': 'bg-warning',
   'Pending': 'bg-secondary',
   'Rejected': 'bg-danger'
  };
  return statusConfig[status] || 'bg-secondary';
 };

 return (
  <div className="container py-5">
   <div className="row">
    <div className="col-12">
     <div className="dashboard-card">
      <h2>Complaint & Support</h2>
      <p className="text-muted">We're here to help resolve any issues you've encountered</p>
     </div>
    </div>
   </div>

   {/* Tabs Navigation */}
   <div className="row mt-4">
    <div className="col-12">
     <ul className="nav nav-tabs">
      <li className="nav-item">
       <button
        className={`nav-link ${activeTab === 'submit' ? 'active' : ''}`}
        onClick={() => setActiveTab('submit')}
       >
        Submit Complaint
       </button>
      </li>
      <li className="nav-item">
       <button
        className={`nav-link ${activeTab === 'history' ? 'active' : ''}`}
        onClick={() => setActiveTab('history')}
       >
        Complaint History
       </button>
      </li>
     </ul>
    </div>
   </div>

   {/* Tab Content */}
   <div className="row mt-4">
    <div className="col-12">
     <div className="dashboard-card">
      {activeTab === 'submit' && (
       <div>
        <h4>Submit a New Complaint</h4>
        <p className="text-muted mb-4">
         Please provide detailed information about your issue. We'll work to resolve it as soon as possible.
        </p>

        <form onSubmit={handleSubmitComplaint}>
         {/* Provider Selection */}
         <div className="row mb-4">
          <div className="col-md-6">
           <label className="form-label">Select Provider *</label>
           <select
            className="form-select"
            name="providerId"
            value={complaint.providerId}
            onChange={handleInputChange}
            required
           >
            <option value="">Choose a provider...</option>
            {userSubscriptions.map(sub => (
             <option key={sub.id} value={sub.id}>
              {sub.provider}
             </option>
            ))}
           </select>
          </div>
         </div>

         {/* Complaint Type and Priority */}
         <div className="row mb-4">
          <div className="col-md-6">
           <label className="form-label">Complaint Type *</label>
           <select
            className="form-select"
            name="type"
            value={complaint.type}
            onChange={handleInputChange}
            required
           >
            <option value="">Select type of complaint...</option>
            {complaintTypes.map(type => (
             <option key={type} value={type}>{type}</option>
            ))}
           </select>
          </div>
          <div className="col-md-6">
           <label className="form-label">Priority Level</label>
           <select
            className="form-select"
            name="priority"
            value={complaint.priority}
            onChange={handleInputChange}
           >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
           </select>
          </div>
         </div>

         {/* Subject */}
         <div className="row mb-4">
          <div className="col-12">
           <label className="form-label">Subject *</label>
           <input
            type="text"
            className="form-control"
            placeholder="Brief description of your complaint..."
            name="subject"
            value={complaint.subject}
            onChange={handleInputChange}
            required
           />
          </div>
         </div>

         {/* Description */}
         <div className="row mb-4">
          <div className="col-12">
           <label className="form-label">Detailed Description *</label>
           <textarea
            className="form-control"
            rows="6"
            placeholder="Please provide detailed information about the issue, including dates, times, and specific problems encountered..."
            name="description"
            value={complaint.description}
            onChange={handleInputChange}
            required
           ></textarea>
           <div className="form-text">
            The more details you provide, the better we can help resolve your issue.
           </div>
          </div>
         </div>

         {/* Expected Resolution */}
         <div className="row mb-4">
          <div className="col-12">
           <label className="form-label">Expected Resolution</label>
           <textarea
            className="form-control"
            rows="3"
            placeholder="What resolution would you like to see? (Optional)"
            name="expectedResolution"
            value={complaint.expectedResolution}
            onChange={handleInputChange}
           ></textarea>
          </div>
         </div>

         {/* Submit Button */}
         <div className="row">
          <div className="col-12">
           <button type="submit" className="btn btn-primary btn-lg">
            Submit Complaint
           </button>
           <p className="text-muted mt-2">
            We typically respond to complaints within 24 hours.
           </p>
          </div>
         </div>
        </form>

        {/* Support Information */}
        <div className="mt-5 pt-4 border-top">
         <h5>Need Immediate Assistance?</h5>
         <div className="row">
          <div className="col-md-6">
           <div className="card">
            <div className="card-body">
             <h6>📞 Call Support</h6>
             <p className="mb-0">+91 9876543210</p>
             <small className="text-muted">Available 24/7</small>
            </div>
           </div>
          </div>
          <div className="col-md-6">
           <div className="card">
            <div className="card-body">
             <h6>✉️ Email Support</h6>
             <p className="mb-0">support@citytiffin.com</p>
             <small className="text-muted">Response within 2 hours</small>
            </div>
           </div>
          </div>
         </div>
        </div>
       </div>
      )}

      {activeTab === 'history' && (
       <div>
        <h4>Your Complaint History</h4>
        {previousComplaints.length === 0 ? (
         <div className="text-center py-5">
          <p className="text-muted">You haven't submitted any complaints yet.</p>
          <button
           className="btn btn-primary"
           onClick={() => setActiveTab('submit')}
          >
           Submit Your First Complaint
          </button>
         </div>
        ) : (
         <div className="row">
          {previousComplaints.map(item => (
           <div key={item.id} className="col-12 mb-4">
            <div className="card">
             <div className="card-body">
              <div className="row">
               <div className="col-md-8">
                <div className="d-flex justify-content-between align-items-start mb-2">
                 <h5 className="card-title">{item.subject}</h5>
                 <span className={`badge ${getStatusBadge(item.status)}`}>
                  {item.status}
                 </span>
                </div>
                <p className="card-text">
                 <strong>Provider:</strong> {item.provider}<br />
                 <strong>Type:</strong> {item.type}<br />
                 <strong>Date:</strong> {item.date}
                </p>
                {item.resolution && (
                 <div className="mt-3 p-3 bg-light rounded">
                  <strong>Resolution:</strong> {item.resolution}
                 </div>
                )}
               </div>
               <div className="col-md-4 text-end">
                <button className="btn btn-outline-primary btn-sm me-2">
                 View Details
                </button>
                {item.status !== 'Resolved' && (
                 <button className="btn btn-outline-warning btn-sm">
                  Follow Up
                 </button>
                )}
               </div>
              </div>
             </div>
            </div>
           </div>
          ))}
         </div>
        )}

        {/* Complaint Statistics */}
        <div className="row mt-5">
         <div className="col-md-3 text-center">
          <div className="dashboard-card">
           <h3 className="text-primary">{previousComplaints.length}</h3>
           <p>Total Complaints</p>
          </div>
         </div>
         <div className="col-md-3 text-center">
          <div className="dashboard-card">
           <h3 className="text-success">
            {previousComplaints.filter(c => c.status === 'Resolved').length}
           </h3>
           <p>Resolved</p>
          </div>
         </div>
         <div className="col-md-3 text-center">
          <div className="dashboard-card">
           <h3 className="text-warning">
            {previousComplaints.filter(c => c.status === 'In Progress').length}
           </h3>
           <p>In Progress</p>
          </div>
         </div>
         <div className="col-md-3 text-center">
          <div className="dashboard-card">
           <h3 className="text-info">24h</h3>
           <p>Avg. Resolution Time</p>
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

export default ComplaintPage;