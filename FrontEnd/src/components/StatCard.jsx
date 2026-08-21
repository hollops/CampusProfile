function StatCard({ title, value, subtitle, items = [], accent = 'blue' }) {
  const safeItems = Array.isArray(items) ? items : [];

  return (
    <article className={`stat-card stat-card--${accent}`}>
      <div className="stat-card-header">
        <p className="stat-card-title">{title}</p>
        <h3 className="stat-card-value">{value}</h3>
      </div>

      {subtitle && <p className="stat-card-subtitle">{subtitle}</p>}

      {safeItems.length > 0 && (
        <ul className="stat-card-list">
          {safeItems.map((item) => (
            <li key={`${title}-${item.name}`}>
              <span>{item.name}</span>
              <strong>{item.count}</strong>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export default StatCard;
