import './Toast.css';

export default function Toast({ notifications, onRemove }) {
  return (
    <div className="toast-container">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`toast toast-${notification.type}`}
        >
          <span>{notification.message}</span>
          <button
            className="toast-close"
            onClick={() => onRemove(notification.id)}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
