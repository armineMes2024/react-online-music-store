import "./Toast.css";

function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="toast">
      <span>✓ {message}</span>
    </div>
  );
}

export default Toast;
