import { Link } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import '../styles/pages.css';

export default function NotFound() {
  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <AlertCircle size={64} className="not-found-icon" />
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>Sorry, the page you are looking for does not exist or has been moved.</p>
        
        <div className="not-found-actions">
          <Link to="/login" className="btn btn-primary">
            Go to Login
          </Link>
          <Link to="/" className="btn btn-secondary">
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
