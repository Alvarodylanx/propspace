import { useState, useEffect, useContext } from 'react';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';

const Profile = () => {
  const { user, setUser } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    username: '',
    phone: '',
    avatar: '',
    oldPassword: '',
    newPassword: ''
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await api.get('/users/profile');
        setFormData({
          username: data.username || '',
          phone: data.phone || '',
          avatar: data.avatar || '',
          oldPassword: '',
          newPassword: ''
        });
      } catch (err) {
        setError('Failed to fetch profile details');
      }
      setLoading(false);
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    setError('');

    try {
      const payload = {
        username: formData.username,
        phone: formData.phone,
        avatar: formData.avatar
      };

      if (formData.oldPassword && formData.newPassword) {
        payload.oldPassword = formData.oldPassword;
        payload.newPassword = formData.newPassword;
      }

      const { data } = await api.put('/users/profile', payload);
      
      // Update local storage user data
      const updatedUser = { ...user, username: data.username };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);

      setMessage('Profile updated successfully');
      setFormData({ ...formData, oldPassword: '', newPassword: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    }
    setSaving(false);
  };

  if (loading) return <div className="loader"></div>;

  return (
    <div style={styles.container}>
      <div className="card" style={styles.card}>
        <h2 style={{ marginBottom: '1.5rem' }}>Account Settings</h2>
        
        {error && <div className="error-msg">{error}</div>}
        {message && <div style={styles.successMsg}>{message}</div>}

        <div style={styles.profileHeader}>
          <img 
            src={formData.avatar || 'https://via.placeholder.com/150'} 
            alt="Avatar" 
            style={styles.avatar} 
          />
          <div>
            <h3>{user.email}</h3>
            <p className="text-muted">Manage your personal information</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Username</label>
            <input name="username" type="text" className="input-field" value={formData.username} onChange={handleChange} />
          </div>
          
          <div className="input-group">
            <label>Phone Number</label>
            <input name="phone" type="text" className="input-field" value={formData.phone} onChange={handleChange} />
          </div>

          <div className="input-group">
            <label>Avatar URL</label>
            <input name="avatar" type="text" className="input-field" value={formData.avatar} onChange={handleChange} />
          </div>

          <hr style={{ borderColor: 'var(--border-color)', margin: '2rem 0' }} />
          <h3 style={{ marginBottom: '1rem' }}>Change Password</h3>

          <div className="input-group">
            <label>Current Password</label>
            <input name="oldPassword" type="password" className="input-field" value={formData.oldPassword} onChange={handleChange} placeholder="Leave blank to keep unchanged" />
          </div>

          <div className="input-group">
            <label>New Password</label>
            <input name="newPassword" type="password" className="input-field" value={formData.newPassword} onChange={handleChange} />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={saving}>
            {saving ? 'Saving...' : 'Save Changes'}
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
    maxWidth: '600px',
    padding: '2rem',
  },
  profileHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    marginBottom: '2rem',
    padding: '1rem',
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderRadius: 'var(--radius)',
  },
  avatar: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid var(--accent-primary)',
  },
  successMsg: {
    color: 'var(--success)',
    background: 'rgba(16, 185, 129, 0.1)',
    padding: '10px',
    borderRadius: '6px',
    borderLeft: '4px solid var(--success)',
    marginBottom: '1rem',
  }
};

export default Profile;
