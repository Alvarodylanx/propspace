import React from 'react';

const PropertyCard = ({ property, isAuthor, onDelete }) => {
  const imageUrl = property.imageUrls && property.imageUrls.length > 0 
    ? property.imageUrls[0] 
    : 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=400&q=80'; // fallback

  return (
    <div className="card" style={styles.card}>
      <img src={imageUrl} alt={property.title} style={styles.image} />
      <div style={styles.content}>
        <div style={styles.header}>
          <h3 style={styles.title}>{property.title}</h3>
          <span style={styles.price}>{property.price.toLocaleString()} FCFA</span>
        </div>
        <p style={styles.location}>{property.city}, {property.country}</p>
        <p style={styles.type}>{property.propertyType}</p>
        <p style={styles.desc}>{property.description.substring(0, 80)}...</p>
        
        {isAuthor && (
          <div style={styles.actions}>
            <button onClick={() => window.location.href = `/edit-listing/${property._id}`} className="btn btn-primary" style={{ width: '48%', padding: '8px' }}>
              Edit
            </button>
            <button onClick={() => onDelete(property._id)} className="btn btn-danger" style={{ width: '48%', padding: '8px' }}>
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  card: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
  },
  content: {
    padding: '1.25rem',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '0.5rem',
  },
  title: {
    fontSize: '1.1rem',
    fontWeight: '600',
    marginRight: '10px',
  },
  price: {
    color: 'var(--accent-primary)',
    fontWeight: '700',
    fontSize: '1.2rem',
  },
  location: {
    color: 'var(--text-muted)',
    fontSize: '0.9rem',
    marginBottom: '0.2rem',
  },
  type: {
    display: 'inline-block',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    color: 'var(--accent-primary)',
    padding: '2px 8px',
    borderRadius: '4px',
    fontSize: '0.8rem',
    marginBottom: '0.8rem',
    alignSelf: 'flex-start',
  },
  desc: {
    fontSize: '0.9rem',
    color: 'var(--text-muted)',
    marginBottom: '1rem',
    flexGrow: 1,
  },
  actions: {
    marginTop: 'auto',
    display: 'flex',
    justifyContent: 'space-between',
    gap: '4%',
  }
};

export default PropertyCard;
