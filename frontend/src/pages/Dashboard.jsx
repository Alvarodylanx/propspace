import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios';
import PropertyCard from '../components/PropertyCard';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchMyProperties = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/properties/my');
      setProperties(data);
    } catch (err) {
      setError('Failed to fetch your properties.');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchMyProperties();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      try {
        await api.delete(`/properties/${id}`);
        setProperties(properties.filter(p => p._id !== id));
      } catch (err) {
        alert('Failed to delete property');
      }
    }
  };

  return (
    <div>
      <div style={styles.header}>
        <h2>Welcome, <span style={{ color: 'var(--accent-primary)' }}>{user?.username}</span></h2>
        <p style={{ color: 'var(--text-muted)' }}>Manage your property listings here.</p>
      </div>

      {error && <div className="error-msg">{error}</div>}

      {loading ? (
        <div className="loader"></div>
      ) : properties.length === 0 ? (
        <div className="card text-center" style={{ padding: '3rem' }}>
          <h3>You haven't listed any properties yet.</h3>
          <p style={{ color: 'var(--text-muted)', margin: '1rem 0' }}>Start your journey by creating your first listing.</p>
          <a href="/create-listing" className="btn btn-primary">Post a Property</a>
        </div>
      ) : (
        <div style={styles.grid}>
          {properties.map(property => (
            <PropertyCard 
              key={property._id} 
              property={property} 
              isAuthor={true} 
              onDelete={handleDelete} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  header: {
    marginBottom: '2rem',
    borderBottom: '1px solid var(--border-color)',
    paddingBottom: '1rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '20px',
    paddingBottom: '40px',
  }
};

export default Dashboard;
