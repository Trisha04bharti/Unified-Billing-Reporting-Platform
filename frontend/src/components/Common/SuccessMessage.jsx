import './SuccessMessage.css';

export default function SuccessMessage({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="success-message-box">
      <div className="success-content">
        <span className="success-icon">✓</span>
        <span>{message}</span>
        {onClose && (
          <button className="success-close" onClick={onClose}>
            ×
          </button>
        )}
      </div>
    </div>
  );
}
