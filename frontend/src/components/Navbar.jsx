import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ChangePasswordModal from './ChangePasswordModal';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [isPasswordModalOpen, setIsPasswordModalOpen] = React.useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>
          StoreRatings
        </Link>
      </div>
      <div className="nav-links">
        {user ? (
          <>
            <span className="nav-link">Welcome, {user.name}</span>
            {user?.role === 'System Administrator' && (
              <Link to="/admin/dashboard" className="nav-link">Dashboard</Link>
            )}
            {user?.role === 'Normal User' && (
              <Link to="/user/stores" className="nav-link">Stores</Link>
            )}
            {user?.role === 'Store Owner' && (
              <Link to="/owner/dashboard" className="nav-link">My Store</Link>
            )}
            <button onClick={() => setIsPasswordModalOpen(true)} className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
              Change Password
            </button>
            <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>
              Logout
            </button>
            <ChangePasswordModal isOpen={isPasswordModalOpen} onClose={() => setIsPasswordModalOpen(false)} />
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="btn btn-primary">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
