import './ErrorMessage.css';

export default function ErrorMessage({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="error-message-box">
      <div className="error-content">
        <span className="error-icon">⚠️</span>
        <span>{message}</span>
        {onClose && (
          <button className="error-close" onClick={onClose}>
            ×
          </button>
        )}
      </div>
    </div>
  );
}
