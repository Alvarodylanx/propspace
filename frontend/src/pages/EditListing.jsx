import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';

const EditListing = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    city: '',
    country: '',
    propertyType: 'Apartment',
    imageUrls: ''
  });

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const { data } = await api.get(`/properties/${id}`);
        setFormData({
          title: data.title,
          description: data.description,
          price: data.price,
          city: data.city,
          country: data.country,
          propertyType: data.propertyType,
          imageUrls: data.imageUrls.join(', ')
        });
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch property details.');
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description || !formData.price || !formData.city || !formData.country || !formData.imageUrls) {
      setError('Please fill in all required fields');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        ...formData,
        price: Number(formData.price),
        imageUrls: formData.imageUrls.split(',').map(url => url.trim()).filter(url => url)
      };
      
      await api.put(`/properties/${id}`, payload);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update listing');
    }
    setSaving(false);
  };

  if (loading) return <div className="loader"></div>;

  return (
    <div style={styles.container}>
      <div className="card" style={styles.card}>
        <h2 style={{ marginBottom: '1.5rem', color: 'var(--accent-primary)' }}>Edit Property Listing</h2>
        
        {error && <div className="error-msg">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Title</label>
            <input name="title" type="text" className="input-field" value={formData.title} onChange={handleChange} placeholder="e.g. Modern Apartment in Downtown" />
          </div>
          
          <div style={styles.row}>
            <div className="input-group" style={{ flex: 1 }}>
              <label>Property Type</label>
              <select name="propertyType" className="input-field" value={formData.propertyType} onChange={handleChange}>
                <option value="Apartment">Apartment</option>
                <option value="House">House</option>
                <option value="Studio">Studio</option>
              </select>
            </div>
            <div className="input-group" style={{ flex: 1 }}>
              <label>Price (FCFA)</label>
              <input name="price" type="number" className="input-field" value={formData.price} onChange={handleChange} placeholder="e.g. 1500000" />
            </div>
          </div>

          <div style={styles.row}>
            <div className="input-group" style={{ flex: 1 }}>
              <label>City</label>
              <input name="city" type="text" className="input-field" value={formData.city} onChange={handleChange} placeholder="e.g. Douala" />
            </div>
            <div className="input-group" style={{ flex: 1 }}>
              <label>Country</label>
              <input name="country" type="text" className="input-field" value={formData.country} onChange={handleChange} placeholder="e.g. Cameroon" />
            </div>
          </div>

          <div className="input-group">
            <label>Image URLs (comma separated)</label>
            <input name="imageUrls" type="text" className="input-field" value={formData.imageUrls} onChange={handleChange} placeholder="https://image1.jpg, https://image2.jpg" />
          </div>

          <div className="input-group">
            <label>Description</label>
            <textarea 
              name="description" 
              className="input-field" 
              rows="4" 
              value={formData.description} 
              onChange={handleChange}
              placeholder="Describe the property..."
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={saving}>
            {saving ? 'Saving...' : 'Update Listing'}
          </button>
          
          <button type="button" onClick={() => navigate('/dashboard')} className="btn btn-outline" style={{ width: '100%', marginTop: '0.5rem' }}>
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    padding: '2rem 0',
  },
  card: {
    width: '100%',
    maxWidth: '800px',
    padding: '2rem',
  },
  row: {
    display: 'flex',
    gap: '20px',
  }
};

export default EditListing;
