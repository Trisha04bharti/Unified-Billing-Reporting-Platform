import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import '../styles/pages.css';

export default function Unauthorized() {
  return (
    <div className="unauthorized-container">
      <div className="unauthorized-content">
        <Lock size={64} className="unauthorized-icon" />
        <h1>403</h1>
        <h2>Access Denied</h2>
        <p>You don't have permission to access this resource.</p>
        
        <div className="unauthorized-actions">
          <Link to="/login" className="btn btn-primary">
            Go Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
