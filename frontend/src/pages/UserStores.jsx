import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

const UserStores = () => {
  const [stores, setStores] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const data = await api.get('/user/stores');
        setStores(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStores();
  }, []);

  const filteredStores = stores.filter(store => 
    store.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    store.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const submitRating = async (storeId, newRating) => {
    try {
      await api.post('/user/ratings', { storeId, score: newRating });
      // Update local state
      setStores(stores.map(store => 
        store.id === storeId ? { ...store, userRating: newRating } : store
      ));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Available Stores</h2>
        <input 
          type="text" 
          placeholder="Search by name or address..." 
          className="input-field"
          style={{ width: '300px' }}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {filteredStores.map(store => (
          <div key={store.id} className="glass-panel">
            <h3>{store.name}</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>{store.address}</p>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Overall Rating</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}><span style={{ color: '#fbbf24' }}>★</span> {store.averageRating?.toFixed(1) || '0.0'}</div>
              </div>
              {store.userRating && (
                <div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Your Rating</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--primary)' }}><span style={{ color: '#fbbf24' }}>★</span> {store.userRating}</div>
                </div>
              )}
            </div>

            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
              <div style={{ marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                {store.userRating ? 'Modify your rating:' : 'Submit a rating:'}
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {[1, 2, 3, 4, 5].map(star => (
                  <button 
                    key={star}
                    className={`btn ${store.userRating === star ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ padding: '0.5rem', flex: 1 }}
                    onClick={() => submitRating(store.id, star)}
                  >
                    {star}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserStores;
