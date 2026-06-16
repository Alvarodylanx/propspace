import { useState, useEffect } from 'react';
import api from '../api/axios';
import PropertyCard from '../components/PropertyCard';

const Home = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Filters
  const [city, setCity] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/properties', {
        params: { city, minPrice, maxPrice }
      });
      setProperties(data);
      setError('');
    } catch (err) {
      setError('Failed to fetch properties');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProperties();
  }, []); // Run exactly once on mount

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProperties();
  };

  return (
    <div>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Find Your Dream Space</h1>
        <p style={styles.heroSubtitle}>Discover premium properties for rent or sale.</p>
        
        <form onSubmit={handleSearch} style={styles.searchForm}>
          <input 
            type="text" 
            placeholder="City" 
            className="input-field" 
            value={city}
            onChange={(e) => setCity(e.target.value)}
            style={styles.searchInput}
          />
          <input 
            type="number" 
            placeholder="Min Price" 
            className="input-field" 
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            style={styles.searchInput}
          />
          <input 
            type="number" 
            placeholder="Max Price" 
            className="input-field" 
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            style={styles.searchInput}
          />
          <button type="submit" className="btn btn-primary">Search</button>
        </form>
      </div>

      {error && <div className="error-msg">{error}</div>}

      {loading ? (
        <div className="loader"></div>
      ) : properties.length === 0 ? (
        <div className="text-center" style={{ margin: '40px 0', color: 'var(--text-muted)' }}>
          <h3>No properties found matching your criteria.</h3>
        </div>
      ) : (
        <div style={styles.grid}>
          {properties.map(property => (
            <PropertyCard key={property._id} property={property} isAuthor={false} />
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  hero: {
    textAlign: 'center',
    padding: '4rem 0',
    marginBottom: '2rem',
    background: 'linear-gradient(180deg, rgba(30, 41, 59, 0.8) 0%, var(--bg-dark) 100%)',
    borderRadius: 'var(--radius)',
  },
  heroTitle: {
    fontSize: '3rem',
    fontWeight: '700',
    marginBottom: '1rem',
    background: '-webkit-linear-gradient(45deg, var(--accent-primary), var(--accent-secondary))',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  heroSubtitle: {
    fontSize: '1.2rem',
    color: 'var(--text-muted)',
    marginBottom: '2rem',
  },
  searchForm: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    maxWidth: '800px',
    margin: '0 auto',
    padding: '0 20px',
    flexWrap: 'wrap',
  },
  searchInput: {
    flex: '1',
    minWidth: '150px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '20px',
    paddingBottom: '40px',
  }
};

export default Home;
