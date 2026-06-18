import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Register from './pages/Register';

import AdminDashboard from './pages/AdminDashboard';
import UserStores from './pages/UserStores';
import OwnerDashboard from './pages/OwnerDashboard';

const AppRoutes = () => {
  const { user, loading } = useAuth();
  
  if (loading) return <div style={{display:'flex', justifyContent:'center', marginTop:'50px'}}>Loading...</div>;

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
      <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />
      
      <Route path="/admin/dashboard" element={
        <PrivateRoute allowedRoles={['System Administrator']}>
          <AdminDashboard />
        </PrivateRoute>
      } />
      
      <Route path="/user/stores" element={
        <PrivateRoute allowedRoles={['Normal User']}>
          <UserStores />
        </PrivateRoute>
      } />
      
      <Route path="/owner/dashboard" element={
        <PrivateRoute allowedRoles={['Store Owner']}>
          <OwnerDashboard />
        </PrivateRoute>
      } />
      
      <Route path="/" element={
        user ? (
          user.role === 'System Administrator' ? <Navigate to="/admin/dashboard" /> :
          user.role === 'Store Owner' ? <Navigate to="/owner/dashboard" /> :
          <Navigate to="/user/stores" />
        ) : <Navigate to="/login" />
      } />
    </Routes>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
};

export default App;
