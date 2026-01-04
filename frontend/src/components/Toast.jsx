export default function Toast({ message, type = 'success', onClose }) {
  if (!message) return null;
  return (
    <div className="toast" role="alert">
      <div style={{ fontWeight: 600, marginBottom: 4 }}>
        {type === 'success' ? 'Success' : 'Info'}
      </div>
      <div>{message}</div>
      <div style={{ marginTop: 8, textAlign: 'right' }}>
        <button className="btn btn-outline" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}