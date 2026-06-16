import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.navbar}>
      <div className="container flex justify-between items-center">
        <Link to="/" style={styles.brand}>
          <span style={styles.accent}>Prop</span>Space
        </Link>
        <div style={styles.links}>
          {user ? (
            <>
              <Link to="/dashboard" style={styles.link}>Dashboard</Link>
              <Link to="/create-listing" style={styles.link}>Post Property</Link>
              <Link to="/profile" style={styles.link}>Profile</Link>
              <button onClick={handleLogout} className="btn btn-outline" style={{ marginLeft: '10px' }}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline" style={{ marginRight: '10px' }}>Login</Link>
              <Link to="/register" className="btn btn-primary">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    backgroundColor: 'var(--bg-card)',
    padding: '1rem 0',
    borderBottom: '1px solid var(--border-color)',
  },
  brand: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: 'var(--text-main)',
  },
  accent: {
    color: 'var(--accent-primary)',
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  link: {
    color: 'var(--text-muted)',
    fontWeight: '500',
    transition: 'var(--transition)',
  }
};

export default Navbar;
