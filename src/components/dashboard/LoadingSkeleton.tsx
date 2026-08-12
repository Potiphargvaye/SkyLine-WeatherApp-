import "./LoadingSkeleton.css";

export default function LoadingSkeleton() {
  return (
    <div className="dashboard-grid">
      <div className="dashboard-col dashboard-col--left">
        <div className="skeleton-block skeleton-block--hero" />
        <div className="skeleton-block skeleton-block--card" />
      </div>
      <div className="dashboard-col dashboard-col--right">
        <div className="skeleton-block skeleton-block--card" />
        <div className="skeleton-block skeleton-block--strip" />
        <div className="skeleton-block skeleton-block--strip" />
      </div>
    </div>
  );
}
