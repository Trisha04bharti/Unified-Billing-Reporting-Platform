import './LoadingSpinner.css';

export default function LoadingSpinner({ size = 'md', fullScreen = false }) {
  if (fullScreen) {
    return (
      <div className="fullscreen-loader">
        <div className={`spinner spinner-${size}`}></div>
        <p>Loading...</p>
      </div>
    );
  }

  return <div className={`spinner spinner-${size}`}></div>;
}
