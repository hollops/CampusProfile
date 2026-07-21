function DashboardCard({ icon, title, text, className = "" }) {
  return (
    <article className={`dashboard-card ${className}`.trim()}>
      {icon && <span className="dashboard-card-icon">{icon}</span>}
      <h3>{title}</h3>
      {text && <p>{text}</p>}
    </article>
  );
}

export default DashboardCard;
