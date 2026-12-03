function StatsCard({ title, value, description, icon: Icon, color }) {
  return (
    <div className="stats-card">
      <div className="stats-top">
        <div>
          <p>{title}</p>
          <h2>{value}</h2>
        </div>

        <div className={`stats-icon ${color}`}>
          <Icon size={23} />
        </div>
      </div>

      <span className="stats-description">{description}</span>
    </div>
  );
}

export default StatsCard;