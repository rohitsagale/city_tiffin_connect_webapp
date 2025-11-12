import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeProviders: 0,
    pendingRequests: 0,
    totalRevenue: 0
  });
  const [providerRequests, setProviderRequests] = useState([]);
  const [recentComplaints, setRecentComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Fetch dashboard stats
      const statsResponse = await adminAPI.getDashboardStats();
      if (statsResponse.success) {
        setStats(statsResponse.data);
      }

      // Fetch provider requests
      const requestsResponse = await adminAPI.getProviderRequests();
      if (requestsResponse.success) {
        setProviderRequests(requestsResponse.data);
      }

      // Fetch recent complaints
      const complaintsResponse = await adminAPI.getAllComplaints();
      if (complaintsResponse.success) {
        setRecentComplaints(complaintsResponse.data.slice(0, 5)); // Get only 5 most recent
      }

    } catch (err) {
      setError('Failed to load dashboard data');
      console.error('Dashboard error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (providerId) => {
    try {
      const response = await adminAPI.approveProvider(providerId);
      if (response.success) {
        // Update local state
        setProviderRequests(prev =>
          prev.map(req =>
            req.id === providerId ? { ...req, status: "Approved", is_approved: true } : req
          )
        );
        // Refresh stats
        fetchDashboardData();
      }
    } catch (err) {
      setError('Failed to approve provider');
      console.error('Approve error:', err);
    }
  };

  const handleReject = async (providerId) => {
    try {
      const response = await adminAPI.rejectProvider(providerId);
      if (response.success) {
        // Update local state
        setProviderRequests(prev =>
          prev.map(req =>
            req.id === providerId ? { ...req, status: "Rejected", is_approved: false } : req
          )
        );
        // Refresh stats
        fetchDashboardData();
      }
    } catch (err) {
      setError('Failed to reject provider');
      console.error('Reject error:', err);
    }
  };

  const getStatusBadge = (status, isApproved) => {
    if (isApproved !== undefined) {
      return isApproved ? 'bg-success' : 'bg-danger';
    }

    switch (status?.toLowerCase()) {
      case 'pending':
        return 'bg-warning';
      case 'approved':
        return 'bg-success';
      case 'rejected':
        return 'bg-danger';
      case 'in progress':
        return 'bg-warning';
      case 'resolved':
        return 'bg-success';
      default:
        return 'bg-secondary';
    }
  };

  const getStatusText = (status, isApproved) => {
    if (isApproved !== undefined) {
      return isApproved ? 'Approved' : 'Rejected';
    }
    return status || 'Pending';
  };

  if (loading) {
    return (
      <div className="container py-5">
        <div className="row">
          <div className="col-12 text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-2">Loading dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-12">
          <div className="dashboard-card">
            <h2>Admin Dashboard</h2>
            <p className="text-muted">Welcome back, {user?.first_name}!</p>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="row">
          <div className="col-12">
            <div className="alert alert-danger" role="alert">
              {error}
              <button
                type="button"
                className="btn-close float-end"
                onClick={() => setError('')}
              ></button>
            </div>
          </div>
        </div>
      )}

      {/* Stats Overview */}
      <div className="row">
        <div className="col-md-3 mb-4">
          <div className="dashboard-card text-center">
            <h3 className="text-primary">{stats.totalUsers || 0}</h3>
            <p>Total Users</p>
          </div>
        </div>
        <div className="col-md-3 mb-4">
          <div className="dashboard-card text-center">
            <h3 className="text-success">{stats.activeProviders || 0}</h3>
            <p>Active Providers</p>
          </div>
        </div>
        <div className="col-md-3 mb-4">
          <div className="dashboard-card text-center">
            <h3 className="text-warning">{stats.pendingRequests || 0}</h3>
            <p>Pending Requests</p>
          </div>
        </div>
        <div className="col-md-3 mb-4">
          <div className="dashboard-card text-center">
            <h3 className="text-info">₹{stats.totalRevenue ? stats.totalRevenue.toLocaleString() : '0'}</h3>
            <p>Total Revenue</p>
          </div>
        </div>
      </div>

      {/* Provider Requests */}
      <div className="row">
        <div className="col-12">
          <div className="dashboard-card">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4>Provider Registration Requests</h4>
              <button
                className="btn btn-outline-primary btn-sm"
                onClick={fetchDashboardData}
              >
                Refresh
              </button>
            </div>

            {providerRequests.length === 0 ? (
              <div className="text-center py-4">
                <p className="text-muted">No pending provider requests</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Business Name</th>
                      <th>Owner</th>
                      <th>Cuisine</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {providerRequests.map(request => (
                      <tr key={request.id}>
                        <td>{request.id}</td>
                        <td>
                          <strong>{request.business_name}</strong>
                          {request.is_featured && (
                            <span className="badge bg-info ms-1">Featured</span>
                          )}
                        </td>
                        <td>
                          {request.owner_first_name} {request.owner_last_name}
                        </td>
                        <td>
                          <span className="badge bg-secondary">{request.cuisine_type}</span>
                        </td>
                        <td>
                          <span className={`badge ${getStatusBadge(request.status, request.is_approved)}`}>
                            {getStatusText(request.status, request.is_approved)}
                          </span>
                        </td>
                        <td>
                          {(!request.is_approved && request.status !== 'Rejected') && (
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
            )}
          </div>
        </div>
      </div>

      {/* Recent Complaints */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="dashboard-card">
            <h4>Recent Complaints</h4>

            {recentComplaints.length === 0 ? (
              <div className="text-center py-4">
                <p className="text-muted">No recent complaints</p>
              </div>
            ) : (
              <div className="list-group">
                {recentComplaints.map(complaint => (
                  <div key={complaint.id} className="list-group-item">
                    <div className="d-flex w-100 justify-content-between">
                      <div>
                        <h6 className="mb-1">{complaint.subject}</h6>
                        <p className="mb-1">
                          User: {complaint.user_email} |
                          Provider: {complaint.provider_name}
                        </p>
                        <p className="mb-1 text-muted small">{complaint.description}</p>
                      </div>
                      <span className={`badge ${getStatusBadge(complaint.status)}`}>
                        {getStatusText(complaint.status)}
                      </span>
                    </div>
                    <small className="text-muted">
                      Submitted: {new Date(complaint.created_at).toLocaleDateString()}
                    </small>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="dashboard-card">
            <h4>Quick Actions</h4>
            <div className="row">
              <div className="col-md-3 mb-2">
                <button className="btn btn-outline-primary w-100">
                  View All Users
                </button>
              </div>
              <div className="col-md-3 mb-2">
                <button className="btn btn-outline-success w-100">
                  View All Providers
                </button>
              </div>
              <div className="col-md-3 mb-2">
                <button className="btn btn-outline-warning w-100">
                  Manage Complaints
                </button>
              </div>
              <div className="col-md-3 mb-2">
                <button className="btn btn-outline-info w-100">
                  Revenue Reports
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;