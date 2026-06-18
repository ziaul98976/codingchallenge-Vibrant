import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'ascending' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [statsRes, usersRes, storesRes] = await Promise.all([
        api.get('/admin/dashboard'),
        api.get('/admin/users'),
        api.get('/admin/stores')
      ]);
      
      setStats(statsRes);
      
      const roleMap = {
        'ADMIN': 'System Administrator',
        'USER': 'Normal User',
        'STORE_OWNER': 'Store Owner'
      };
      
      setUsers(usersRes.map(u => ({ ...u, role: roleMap[u.role] || u.role })));
      setStores(storesRes);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="container" style={{ textAlign: 'center' }}>Loading...</div>;

  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const getSortedAndFilteredData = (data, isStore = false) => {
    let filtered = data.filter(item => {
      const search = searchQuery.toLowerCase();
      if (isStore) {
        return item.name.toLowerCase().includes(search) || item.address.toLowerCase().includes(search) || item.email.toLowerCase().includes(search);
      }
      return item.name.toLowerCase().includes(search) || item.email.toLowerCase().includes(search) || item.address.toLowerCase().includes(search) || item.role.toLowerCase().includes(search);
    });

    return filtered.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];
      if (sortConfig.key === 'averageRating') {
        aVal = a.averageRating || 0;
        bVal = b.averageRating || 0;
      }
      if (aVal < bVal) return sortConfig.direction === 'ascending' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'ascending' ? 1 : -1;
      return 0;
    });
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>System Administrator Dashboard</h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-primary" onClick={() => {}}>+ Add Store</button>
          <button className="btn btn-secondary" onClick={() => {}}>+ Add User</button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button 
          className={`btn ${activeTab === 'dashboard' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('dashboard')}
        >Overview</button>
        <button 
          className={`btn ${activeTab === 'users' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('users')}
        >Manage Users</button>
        <button 
          className={`btn ${activeTab === 'stores' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('stores')}
        >Manage Stores</button>
      </div>

      {activeTab !== 'dashboard' && (
        <div style={{ marginBottom: '1rem' }}>
          <input 
            type="text" 
            placeholder="Search by name, email, address..." 
            className="input-field"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ maxWidth: '400px' }}
          />
        </div>
      )}

      {activeTab === 'dashboard' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <div className="glass-panel" style={{ textAlign: 'center' }}>
            <h3 style={{ color: 'var(--text-muted)' }}>Total Users</h3>
            <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--primary)' }}>{stats.totalUsers}</div>
          </div>
          <div className="glass-panel" style={{ textAlign: 'center' }}>
            <h3 style={{ color: 'var(--text-muted)' }}>Total Stores</h3>
            <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--secondary)' }}>{stats.totalStores}</div>
          </div>
          <div className="glass-panel" style={{ textAlign: 'center' }}>
            <h3 style={{ color: 'var(--text-muted)' }}>Total Ratings</h3>
            <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--success)' }}>{stats.totalRatings}</div>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th onClick={() => handleSort('name')} style={{cursor: 'pointer'}}>Name {sortConfig.key === 'name' ? (sortConfig.direction === 'ascending' ? '↑' : '↓') : ''}</th>
                <th onClick={() => handleSort('email')} style={{cursor: 'pointer'}}>Email {sortConfig.key === 'email' ? (sortConfig.direction === 'ascending' ? '↑' : '↓') : ''}</th>
                <th onClick={() => handleSort('address')} style={{cursor: 'pointer'}}>Address {sortConfig.key === 'address' ? (sortConfig.direction === 'ascending' ? '↑' : '↓') : ''}</th>
                <th onClick={() => handleSort('role')} style={{cursor: 'pointer'}}>Role {sortConfig.key === 'role' ? (sortConfig.direction === 'ascending' ? '↑' : '↓') : ''}</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {getSortedAndFilteredData(users, false).map(user => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.address}</td>
                  <td>
                    <span className={`badge badge-${user.role.split(' ')[1]?.toLowerCase() || 'default'}`}>{user.role}</span>
                  </td>
                  <td>
                    <button className="btn btn-secondary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.875rem' }}>Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'stores' && (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th onClick={() => handleSort('name')} style={{cursor: 'pointer'}}>Store Name {sortConfig.key === 'name' ? (sortConfig.direction === 'ascending' ? '↑' : '↓') : ''}</th>
                <th onClick={() => handleSort('email')} style={{cursor: 'pointer'}}>Email {sortConfig.key === 'email' ? (sortConfig.direction === 'ascending' ? '↑' : '↓') : ''}</th>
                <th onClick={() => handleSort('address')} style={{cursor: 'pointer'}}>Address {sortConfig.key === 'address' ? (sortConfig.direction === 'ascending' ? '↑' : '↓') : ''}</th>
                <th onClick={() => handleSort('averageRating')} style={{cursor: 'pointer'}}>Rating {sortConfig.key === 'averageRating' ? (sortConfig.direction === 'ascending' ? '↑' : '↓') : ''}</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {getSortedAndFilteredData(stores, true).map(store => (
                <tr key={store.id}>
                  <td>{store.name}</td>
                  <td>{store.email}</td>
                  <td>{store.address}</td>
                  <td><span style={{ color: '#fbbf24' }}>★</span> {store.averageRating?.toFixed(1) || '0.0'}</td>
                  <td>
                    <button className="btn btn-secondary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.875rem' }}>Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
