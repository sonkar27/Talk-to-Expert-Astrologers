import React from 'react';
import { Navigate } from 'react-router-dom';
import { authAPI } from '../services/apiService';

const ProtectedRoute = ({ children }) => {
  const isAuthenticated = authAPI.isAuthenticated();

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;