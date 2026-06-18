import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

const OwnerDashboard = () => {
  const [storeDetails, setStoreDetails] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const data = await api.get('/owner/dashboard');
        setStoreDetails({
          name: data.store.name,
          address: data.store.address,
          averageRating: data.averageRating.toFixed(1),
          totalRatings: data.ratings.length
        });
        
        setRatings(data.ratings.map((r, i) => ({
          id: i,
          userName: r.user.name,
          userEmail: r.user.email,
          rating: r.score,
          date: new Date(r.date).toLocaleDateString()
        })));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <div className="glass-panel" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h2 style={{ marginBottom: '0.5rem' }}>{storeDetails.name}</h2>
            <p style={{ color: 'var(--text-muted)' }}>{storeDetails.address}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
              <span style={{ color: '#fbbf24' }}>★</span> {storeDetails.averageRating}
            </div>
            <div style={{ color: 'var(--text-muted)' }}>Based on {storeDetails.totalRatings} ratings</div>
          </div>
        </div>
      </div>

      <h3 style={{ marginBottom: '1rem' }}>Recent Ratings</h3>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>User Name</th>
              <th>User Email</th>
              <th>Date</th>
              <th>Rating</th>
            </tr>
          </thead>
          <tbody>
            {ratings.map(rating => (
              <tr key={rating.id}>
                <td>{rating.userName}</td>
                <td>{rating.userEmail}</td>
                <td>{rating.date}</td>
                <td>
                  <div style={{ color: '#fbbf24', fontWeight: 'bold' }}>
                    {'★'.repeat(rating.rating)}{'☆'.repeat(5 - rating.rating)}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OwnerDashboard;
