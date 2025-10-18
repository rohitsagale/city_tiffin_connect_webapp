import { apiCall, handleApiError } from './api';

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
 login: async (email, password, role) => {
  try {
   // In real app, this would be an API call
   // const response = await apiCall('/auth/login', {
   //   method: 'POST',
   //   body: JSON.stringify({ email, password, role }),
   // });

   // Mock response for development
   await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay

   const mockUsers = {
    user: {
     id: 1,
     email: email,
     role: 'user',
     name: 'John Doe',
     phone: '+91 9876543210',
     address: '123 Main St, Pune'
    },
    provider: {
     id: 2,
     email: email,
     role: 'provider',
     name: 'Mrs. Sharma',
     businessName: "Mama's Kitchen",
     phone: '+91 9876543211',
     address: '456 Kothrud, Pune'
    },
    admin: {
     id: 3,
     email: email,
     role: 'admin',
     name: 'Admin User',
     phone: '+91 9876543212',
     address: 'Admin Office, Pune'
    }
   };

   const user = mockUsers[role] || mockUsers.user;
   const token = `mock-jwt-token-${user.id}`;

   // Store token and user
   tokenService.setToken(token);
   userService.setCurrentUser(user);

   return {
    success: true,
    message: 'Login successful',
    data: { user, token }
   };
  } catch (error) {
   return handleApiError(error);
  }
 },

 // User registration
 register: async (userData) => {
  try {
   // In real app, this would be an API call
   // const response = await apiCall('/auth/register', {
   //   method: 'POST',
   //   body: JSON.stringify(userData),
   // });

   // Mock response for development
   await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API delay

   const user = {
    id: Math.floor(Math.random() * 1000),
    ...userData,
    role: userData.businessName ? 'provider' : 'user'
   };

   const token = `mock-jwt-token-${user.id}`;

   // Store token and user
   tokenService.setToken(token);
   userService.setCurrentUser(user);

   return {
    success: true,
    message: 'Registration successful',
    data: { user, token }
   };
  } catch (error) {
   return handleApiError(error);
  }
 },

 // User logout
 logout: async () => {
  try {
   // In real app, this would be an API call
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
   // Mock API call
   await new Promise(resolve => setTimeout(resolve, 1000));

   return {
    success: true,
    message: 'Password reset instructions sent to your email',
    data: null
   };
  } catch (error) {
   return handleApiError(error);
  }
 },

 // Reset password
 resetPassword: async (token, newPassword) => {
  try {
   // Mock API call
   await new Promise(resolve => setTimeout(resolve, 1000));

   return {
    success: true,
    message: 'Password reset successful',
    data: null
   };
  } catch (error) {
   return handleApiError(error);
  }
 },

 // Change password
 changePassword: async (currentPassword, newPassword) => {
  try {
   // Mock API call
   await new Promise(resolve => setTimeout(resolve, 1000));

   return {
    success: true,
    message: 'Password changed successfully',
    data: null
   };
  } catch (error) {
   return handleApiError(error);
  }
 },

 // Verify email
 verifyEmail: async (token) => {
  try {
   // Mock API call
   await new Promise(resolve => setTimeout(resolve, 1000));

   return {
    success: true,
    message: 'Email verified successfully',
    data: null
   };
  } catch (error) {
   return handleApiError(error);
  }
 },

 // Resend verification email
 resendVerification: async (email) => {
  try {
   // Mock API call
   await new Promise(resolve => setTimeout(resolve, 1000));

   return {
    success: true,
    message: 'Verification email sent',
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
   // Mock API call
   await new Promise(resolve => setTimeout(resolve, 500));

   const currentToken = tokenService.getToken();
   if (!currentToken) {
    throw new Error('No token to refresh');
   }

   // In real app, this would call your refresh token endpoint
   const newToken = `refreshed-${currentToken}`;
   tokenService.setToken(newToken);

   return {
    success: true,
    data: { token: newToken }
   };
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