export default function DashboardCard({ icon: Icon, label, value, tone = 'blue' }) {
  return (
    <section className={`metric metric-${tone}`}>
      {Icon && <Icon size={22} />}
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </section>
  );
}
