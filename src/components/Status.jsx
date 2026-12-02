// Name: Laraib Aziz | Registration No: 2500611
export default function Status({ loading, error, onRetry }) {
  if (loading) return <div className="loading-state" role="status">Loading tasks…</div>;
  if (error) return <div className="error-banner" role="alert">{error}<button onClick={onRetry}>Retry</button></div>;
  return null;
}
