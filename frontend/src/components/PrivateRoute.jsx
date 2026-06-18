import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect based on role if they try to access an unauthorized page
    if (user.role === 'System Administrator') return <Navigate to="/admin/dashboard" replace />;
    if (user.role === 'Normal User') return <Navigate to="/user/stores" replace />;
    if (user.role === 'Store Owner') return <Navigate to="/owner/dashboard" replace />;
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PrivateRoute;
