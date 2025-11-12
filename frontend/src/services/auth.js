import api from './api';
const { apiCall, handleApiError } = api;

// Authentication service
const AUTH_BASE_URL = 'http://localhost:5000/auth'; // Your Flask auth endpoints

// Token management
export const tokenService = {
 getToken: () => {
  return localStorage.getItem('authToken');
 },

 setToken: (token) => {
  localStorage.setItem('authToken', token);
 },

 removeToken: () => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('user');
 },

 isValid: () => {
  const token = localStorage.getItem('authToken');
  if (!token) return false;

  try {
   const payload = JSON.parse(atob(token.split('.')[1]));
   return payload.exp > Date.now() / 1000;
  } catch {
   return false;
  }
 }
};

// User management
export const userService = {
 getCurrentUser: () => {
  try {
   const user = localStorage.getItem('user');
   return user ? JSON.parse(user) : null;
  } catch {
   return null;
  }
 },

 setCurrentUser: (user) => {
  localStorage.setItem('user', JSON.stringify(user));
 },

 removeCurrentUser: () => {
  localStorage.removeItem('user');
 },

 updateUserProfile: (userData) => {
  const user = userService.getCurrentUser();
  if (user) {
   const updatedUser = { ...user, ...userData };
   userService.setCurrentUser(updatedUser);
  }
 }
};

// Authentication functions
export const authAPI = {
 // User login
 login: async (email, password) => {
  try {
   const response = await apiCall('/auth/login', {
     method: 'POST',
     body: JSON.stringify({ email, password }),
   });

   if (response.access_token) {
    // Store token and user
    tokenService.setToken(response.access_token);
    
    // If user data is included in response, store it
    if (response.user) {
     userService.setCurrentUser(response.user);
    } else {
     // If user data is not included, you might want to fetch it separately
     // For now, we'll store basic user info from what we have
     const user = {
      email: email,
      // You can add more fields or make another API call to get user details
     };
     userService.setCurrentUser(user);
    }

    return {
     success: true,
     message: 'Login successful',
     data: response
    };
   } else {
    return {
     success: false,
     message: response.error || 'Login failed',
     data: null
    };
   }
  } catch (error) {
   return handleApiError(error);
  }
 },

 // User registration
 register: async (userData) => {
  try {
   // Prepare data for API - handle both user and provider registration
   const apiData = {
    email: userData.email,
    password: userData.password,
    phone: userData.phone,
    address: userData.address
   };

   // Add name fields based on role
   if (userData.businessName) {
    // Provider registration
    apiData.first_name = userData.ownerFirstName;
    apiData.middle_name = userData.ownerMiddleName;
    apiData.last_name = userData.ownerLastName;
    apiData.role = 'provider';
    
    // Provider-specific fields
    const providerData = {
     business_name: userData.businessName,
     cuisine_type: userData.cuisineType,
     experience_years: userData.experience,
     fssai_license: userData.licenseNumber,
     price_range: userData.priceRange
    };
    
    // You might want to create a separate provider registration endpoint
    // For now, we'll include provider data in the main registration
    Object.assign(apiData, providerData);
   } else {
    // User registration
    apiData.first_name = userData.firstName;
    apiData.middle_name = userData.middleName;
    apiData.last_name = userData.lastName;
    apiData.role = 'user';
   }

   const response = await apiCall('/auth/register', {
     method: 'POST',
     body: JSON.stringify(apiData),
   });

   if (response.message && response.message.includes('successfully')) {
    // Auto-login after successful registration
    const loginResult = await authAPI.login(userData.email, userData.password);
    
    if (loginResult.success) {
     return {
      success: true,
      message: 'Registration successful',
      data: loginResult.data
     };
    } else {
     return {
      success: true,
      message: 'Registration successful. Please login.',
      data: null
     };
    }
   } else {
    return {
     success: false,
     message: response.error || 'Registration failed',
     data: null
    };
   }
  } catch (error) {
   return handleApiError(error);
  }
 },

 // User logout
 logout: async () => {
  try {
   // In real app, you might want to call a logout endpoint
   // await apiCall('/auth/logout', { method: 'POST' });

   // Clear local storage
   tokenService.removeToken();
   userService.removeCurrentUser();

   return {
    success: true,
    message: 'Logout successful',
    data: null
   };
  } catch (error) {
   // Still clear local storage even if API call fails
   tokenService.removeToken();
   userService.removeCurrentUser();
   return handleApiError(error);
  }
 },

 // Forgot password
 forgotPassword: async (email) => {
  try {
   const response = await apiCall('/auth/forgot-password', {
     method: 'POST',
     body: JSON.stringify({ email }),
   });

   return {
    success: true,
    message: response.message || 'Password reset instructions sent to your email',
    data: null
   };
  } catch (error) {
   return handleApiError(error);
  }
 },

 // Reset password
 resetPassword: async (token, newPassword) => {
  try {
   const response = await apiCall('/auth/reset-password', {
     method: 'POST',
     body: JSON.stringify({ token, new_password: newPassword }),
   });

   return {
    success: true,
    message: response.message || 'Password reset successful',
    data: null
   };
  } catch (error) {
   return handleApiError(error);
  }
 },

 // Change password
 changePassword: async (currentPassword, newPassword) => {
  try {
   const response = await apiCall('/auth/change-password', {
     method: 'POST',
     body: JSON.stringify({ 
       current_password: currentPassword, 
       new_password: newPassword 
     }),
   });

   return {
    success: true,
    message: response.message || 'Password changed successfully',
    data: null
   };
  } catch (error) {
   return handleApiError(error);
  }
 },

 // Verify email
 verifyEmail: async (token) => {
  try {
   const response = await apiCall('/auth/verify-email', {
     method: 'POST',
     body: JSON.stringify({ token }),
   });

   return {
    success: true,
    message: response.message || 'Email verified successfully',
    data: null
   };
  } catch (error) {
   return handleApiError(error);
  }
 },

 // Resend verification email
 resendVerification: async (email) => {
  try {
   const response = await apiCall('/auth/resend-verification', {
     method: 'POST',
     body: JSON.stringify({ email }),
   });

   return {
    success: true,
    message: response.message || 'Verification email sent',
    data: null
   };
  } catch (error) {
   return handleApiError(error);
  }
 },

 // Check if user is authenticated
 isAuthenticated: () => {
  return tokenService.isValid();
 },

 // Get user role
 getUserRole: () => {
  const user = userService.getCurrentUser();
  return user ? user.role : null;
 },

 // Check if user has specific role
 hasRole: (role) => {
  const userRole = authAPI.getUserRole();
  return userRole === role;
 },

 // Check if user has any of the specified roles
 hasAnyRole: (roles) => {
  const userRole = authAPI.getUserRole();
  return roles.includes(userRole);
 }
};

// Protected route helper
export const requireAuth = (requiredRole = null) => {
 return (to, from, next) => {
  if (!authAPI.isAuthenticated()) {
   return next('/login');
  }

  if (requiredRole && !authAPI.hasRole(requiredRole)) {
   return next('/unauthorized');
  }

  return next();
 };
};

// Route guards
export const routeGuards = {
 // For authenticated users only
 authOnly: () => authAPI.isAuthenticated(),

 // For guest users only (not authenticated)
 guestOnly: () => !authAPI.isAuthenticated(),

 // For specific roles
 roleOnly: (role) => authAPI.hasRole(role),

 // For any of the specified roles
 anyRole: (roles) => authAPI.hasAnyRole(roles),

 // For admin only
 adminOnly: () => authAPI.hasRole('admin'),

 // For provider only
 providerOnly: () => authAPI.hasRole('provider'),

 // For user only
 userOnly: () => authAPI.hasRole('user')
};

// Session management
export const sessionService = {
 // Initialize session
 init: () => {
  // Check if token is valid on app start
  if (!tokenService.isValid()) {
   tokenService.removeToken();
   userService.removeCurrentUser();
  }
 },

 // Refresh token
 refreshToken: async () => {
  try {
   const response = await apiCall('/auth/refresh', {
     method: 'POST'
   });

   if (response.access_token) {
    tokenService.setToken(response.access_token);
    return {
     success: true,
     data: { token: response.access_token }
    };
   } else {
    throw new Error('Token refresh failed');
   }
  } catch (error) {
   tokenService.removeToken();
   userService.removeCurrentUser();
   return handleApiError(error);
  }
 },

 // Check session status
 getStatus: () => {
  const isAuthenticated = authAPI.isAuthenticated();
  const user = userService.getCurrentUser();

  return {
   isAuthenticated,
   user,
   role: user ? user.role : null,
   token: tokenService.getToken()
  };
 }
};

// Initialize session on import
sessionService.init();

export default {
 tokenService,
 userService,
 authAPI,
 routeGuards,
 sessionService,
 requireAuth
};