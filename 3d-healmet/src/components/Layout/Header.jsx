import { Link, useLocation } from 'react-router-dom';
import './Header.css';

export default function Header() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="app-header">
      <div className="header-content">
        <Link to="/" className="logo">
          <h1>🪖 Helmet Showroom</h1>
        </Link>
        <nav className="header-nav">
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
          >
            Showroom
          </Link>
          <Link 
            to="/helmets" 
            className={`nav-link ${isActive('/helmets') ? 'active' : ''}`}
          >
            Manage Helmets
          </Link>
        </nav>
      </div>
    </header>
  );
}

