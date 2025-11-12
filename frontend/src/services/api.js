// Base API configuration
const API_BASE_URL = 'http://localhost:5000/'; // Your Flask backend URL

// Common headers
const getHeaders = () => {
 const token = localStorage.getItem('authToken');
 return {
  'Content-Type': 'application/json',
  'Authorization': token ? `Bearer ${token}` : '',
 };
};

// Generic API call function
export const apiCall = async (endpoint, options = {}) => {  // Added 'export' here
 try {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
   headers: getHeaders(),
   ...options,
  });

  if (!response.ok) {
   throw new Error(`API error: ${response.status}`);
  }

  return await response.json();
 } catch (error) {
  console.error('API call failed:', error);
  throw error;
 }
};

// Provider APIs
export const providerAPI = {
 // Get all providers
 getAllProviders: async (filters = {}) => {
  const queryParams = new URLSearchParams(filters).toString();
  return await apiCall(`/providers?${queryParams}`);
 },

 // Get provider by ID
 getProviderById: async (id) => {
  return await apiCall(`/providers/${id}`);
 },

 // Get top providers
 getTopProviders: async () => {
  return await apiCall('/providers/top');
 },

 // Register new provider
 registerProvider: async (providerData) => {
  return await apiCall('/providers/register', {
   method: 'POST',
   body: JSON.stringify(providerData),
  });
 },

 // Update provider profile
 updateProvider: async (id, providerData) => {
  return await apiCall(`/providers/${id}`, {
   method: 'PUT',
   body: JSON.stringify(providerData),
  });
 },

 // Get provider subscribers
 getSubscribers: async (providerId) => {
  return await apiCall(`/providers/${providerId}/subscribers`);
 },
};

// User APIs
export const userAPI = {
 // Get user profile
 getProfile: async (userId) => {
  return await apiCall(`/users/${userId}`);
 },

 // Update user profile
 updateProfile: async (userId, userData) => {
  return await apiCall(`/users/${userId}`, {
   method: 'PUT',
   body: JSON.stringify(userData),
  });
 },

 // Get user subscriptions
 getSubscriptions: async (userId) => {
  return await apiCall(`/users/${userId}/subscriptions`);
 },

 // Get user payment history
 getPaymentHistory: async (userId) => {
  return await apiCall(`/users/${userId}/payments`);
 },
};

// Subscription APIs
export const subscriptionAPI = {
 // Create new subscription
 createSubscription: async (subscriptionData) => {
  return await apiCall('/subscriptions', {
   method: 'POST',
   body: JSON.stringify(subscriptionData),
  });
 },

 // Cancel subscription
 cancelSubscription: async (subscriptionId) => {
  return await apiCall(`/subscriptions/${subscriptionId}`, {
   method: 'DELETE',
  });
 },

 // Update subscription
 updateSubscription: async (subscriptionId, updateData) => {
  return await apiCall(`/subscriptions/${subscriptionId}`, {
   method: 'PUT',
   body: JSON.stringify(updateData),
  });
 },
};

// Payment APIs
export const paymentAPI = {
 // Initiate payment
 initiatePayment: async (paymentData) => {
  return await apiCall('/payments/initiate', {
   method: 'POST',
   body: JSON.stringify(paymentData),
  });
 },

 // Verify payment
 verifyPayment: async (paymentId) => {
  return await apiCall(`/payments/${paymentId}/verify`);
 },

 // Get payment details
 getPayment: async (paymentId) => {
  return await apiCall(`/payments/${paymentId}`);
 },

 // Process refund
 processRefund: async (paymentId, refundData) => {
  return await apiCall(`/payments/${paymentId}/refund`, {
   method: 'POST',
   body: JSON.stringify(refundData),
  });
 },
};

// Feedback APIs
export const feedbackAPI = {
 // Submit feedback
 submitFeedback: async (feedbackData) => {
  return await apiCall('/feedback', {
   method: 'POST',
   body: JSON.stringify(feedbackData),
  });
 },

 // Get feedback for provider
 getProviderFeedback: async (providerId) => {
  return await apiCall(`/feedback/provider/${providerId}`);
 },

 // Get user's feedback
 getUserFeedback: async (userId) => {
  return await apiCall(`/feedback/user/${userId}`);
 },

 // Update feedback
 updateFeedback: async (feedbackId, updateData) => {
  return await apiCall(`/feedback/${feedbackId}`, {
   method: 'PUT',
   body: JSON.stringify(updateData),
  });
 },

 // Delete feedback
 deleteFeedback: async (feedbackId) => {
  return await apiCall(`/feedback/${feedbackId}`, {
   method: 'DELETE',
  });
 },
};

// Complaint APIs
export const complaintAPI = {
 // Submit complaint
 submitComplaint: async (complaintData) => {
  return await apiCall('/complaints', {
   method: 'POST',
   body: JSON.stringify(complaintData),
  });
 },

 // Get user complaints
 getUserComplaints: async (userId) => {
  return await apiCall(`/complaints/user/${userId}`);
 },

 // Get all complaints (admin)
 getAllComplaints: async () => {
  return await apiCall('/complaints');
 },

 // Update complaint status
 updateComplaint: async (complaintId, updateData) => {
  return await apiCall(`/complaints/${complaintId}`, {
   method: 'PUT',
   body: JSON.stringify(updateData),
  });
 },

 // Get complaint by ID
 getComplaint: async (complaintId) => {
  return await apiCall(`/complaints/${complaintId}`);
 },
};

// Admin APIs
export const adminAPI = {
 // Get all users
 getAllUsers: async () => {
  return await apiCall('/admin/users');
 },

 // Get all providers
 getAllProviders: async () => {
  return await apiCall('/admin/providers');
 },

 // Get provider registration requests
 getProviderRequests: async () => {
  return await apiCall('/admin/provider-requests');
 },

 // Approve provider
 approveProvider: async (providerId) => {
  return await apiCall(`/admin/providers/${providerId}/approve`, {
   method: 'PUT',
  });
 },

 // Reject provider
 rejectProvider: async (providerId) => {
  return await apiCall(`/admin/providers/${providerId}/reject`, {
   method: 'PUT',
  });
 },

 // Get dashboard stats
 getDashboardStats: async () => {
  return await apiCall('/admin/stats');
 },

 // Get revenue data
 getRevenueData: async (period = 'monthly') => {
  return await apiCall(`/admin/revenue?period=${period}`);
 },
};

// Search APIs
export const searchAPI = {
 // Search providers
 searchProviders: async (searchParams) => {
  const queryParams = new URLSearchParams(searchParams).toString();
  return await apiCall(`/search/providers?${queryParams}`);
 },

 // Get popular searches
 getPopularSearches: async () => {
  return await apiCall('/search/popular');
 },
};

// Mock data for development (remove in production)
export const mockData = {
 providers: [
  {
   id: 1,
   name: "Mama's Kitchen",
   cuisine: "Maharashtrian",
   area: "Kothrud",
   price: "₹2500/month",
   rating: 4.5,
   deliveryTime: "30-40 mins",
   image: "https://via.placeholder.com/300x200?text=Mama's+Kitchen"
  },
  {
   id: 2,
   name: "Spice Route",
   cuisine: "North Indian",
   area: "FC Road",
   price: "₹2800/month",
   rating: 4.8,
   deliveryTime: "25-35 mins",
   image: "https://via.placeholder.com/300x200?text=Spice+Route"
  }
 ],
 userSubscriptions: [
  {
   id: 1,
   provider: "Mama's Kitchen",
   plan: "Monthly",
   price: "₹2500",
   status: "Active",
   startDate: "2024-01-01",
   endDate: "2024-01-31"
  }
 ]
};

// Utility function to check if user is online
export const isOnline = () => navigator.onLine;

// Utility function for handling API errors
export const handleApiError = (error) => {
 if (!isOnline()) {
  return {
   success: false,
   message: 'No internet connection. Please check your network.',
   data: null
  };
 }

 if (error.message.includes('401')) {
  // Unauthorized - clear token and redirect to login
  localStorage.removeItem('authToken');
  localStorage.removeItem('user');
  window.location.href = '/login';
  return {
   success: false,
   message: 'Session expired. Please login again.',
   data: null
  };
 }

 return {
  success: false,
  message: 'Something went wrong. Please try again.',
  data: null
 };
};

// Update default export to include apiCall
export default {
 apiCall,  // Added apiCall to default export
 providerAPI,
 userAPI,
 subscriptionAPI,
 paymentAPI,
 feedbackAPI,
 complaintAPI,
 adminAPI,
 searchAPI,
 mockData,
 handleApiError
};