
function Loading({ message = 'Loading data...' }) {
  return (
    <div className="loading-container" role="status">
      <div className="loading-spinner"></div>
      <p>{message}</p>
    </div>
  );
}

export default Loading;
