import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI, userService, tokenService, sessionService } from '../services/auth';

const AuthContext = createContext();

export const useAuth = () => {
 return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
 const [user, setUser] = useState(null);
 const [loading, setLoading] = useState(true);

 // Initialize auth state
 useEffect(() => {
  const initializeAuth = async () => {
   const sessionStatus = sessionService.getStatus();

   if (sessionStatus.isAuthenticated) {
    setUser(sessionStatus.user);
   } else {
    // Token might be expired, clear it
    tokenService.removeToken();
    userService.removeCurrentUser();
   }

   setLoading(false);
  };

  initializeAuth();
 }, []);

 const login = async (email, password, role) => {
  setLoading(true);
  try {
   const result = await authAPI.login(email, password, role);

   if (result.success) {
    setUser(result.data.user);
    return { success: true, user: result.data.user };
   } else {
    return { success: false, error: result.message };
   }
  } catch (error) {
   console.error('Login error:', error);
   return { success: false, error: 'Login failed. Please try again.' };
  } finally {
   setLoading(false);
  }
 };

 const register = async (userData) => {
  setLoading(true);
  try {
   const result = await authAPI.register(userData);

   if (result.success) {
    setUser(result.data.user);
    return { success: true, user: result.data.user };
   } else {
    return { success: false, error: result.message };
   }
  } catch (error) {
   console.error('Registration error:', error);
   return { success: false, error: 'Registration failed. Please try again.' };
  } finally {
   setLoading(false);
  }
 };

 const logout = async () => {
  setLoading(true);
  try {
   await authAPI.logout();
   setUser(null);
  } catch (error) {
   console.error('Logout error:', error);
   // Still clear local state even if API call fails
   setUser(null);
  } finally {
   setLoading(false);
  }
 };

 const updateUser = (userData) => {
  const updatedUser = { ...user, ...userData };
  setUser(updatedUser);
  userService.setCurrentUser(updatedUser);
 };

 const value = {
  user,
  login,
  register,
  logout,
  updateUser,
  loading,
  isAuthenticated: !!user,
  userRole: user?.role
 };

 return (
  <AuthContext.Provider value={value}>
   {children}
  </AuthContext.Provider>
 );
};