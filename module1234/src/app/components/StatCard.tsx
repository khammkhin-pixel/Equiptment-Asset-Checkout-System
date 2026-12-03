interface StatCardProps {
  title: string;
  value: number;
}

export default function StatCard({
  title,
  value,
}: StatCardProps) {
  return (
    <div className="stat-card">
      <h3>{title}</h3>
      <h2>{value}</h2>
    </div>
  );
}