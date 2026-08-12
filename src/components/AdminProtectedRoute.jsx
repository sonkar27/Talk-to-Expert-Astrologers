/* eslint-disable no-console */
import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { authAPI } from '../services/apiService';

const AdminProtectedRoute = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    checkAdminAccess();
  }, []);

  const checkAdminAccess = async () => {
    try {
      // Check if user is authenticated
      if (!authAPI.isAuthenticated()) {
        setLoading(false);
        return;
      }

      // Get current user to check role
      const response = await authAPI.getCurrentUser();
      if (response && response.user && response.user.role === 'admin') {
        setIsAdmin(true);
      }
    } catch (error) {
      console.error('Admin access check failed:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-400 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-white">Checking access...</h2>
        </div>
      </div>
    );
  }

  if (!authAPI.isAuthenticated()) {
    return <Navigate to="/login" state={{ message: 'Please login to access admin panel', redirectTo: '/admin' }} />;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center p-8">
          <div className="text-6xl mb-6">🚫</div>
          <h1 className="text-3xl font-bold text-gradient mb-4">Access Denied</h1>
          <p className="text-gray-300 mb-6">
            You don't have permission to access the admin panel. This area is restricted to administrators only.
          </p>
          <div className="space-y-3">
            <button 
              onClick={() => window.history.back()}
              className="btn btn-secondary w-full"
            >
              Go Back
            </button>
            <button 
              onClick={() => window.location.href = '/'}
              className="btn btn-primary w-full"
            >
              Go to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return children;
};

export default AdminProtectedRoute;
