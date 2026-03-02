export default function Stats({ stats }) {
  if (!stats) return null;

  const items = [
    { label: "Total", value: stats.total },
    { label: "Completed", value: stats.completed },
    { label: "Pending", value: stats.pending },
    { label: "Completion", value: `${stats.completion_percentage}%` },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-xl2 border border-earth/15 bg-white/70 p-4 shadow-soft"
        >
          <div className="text-xs font-medium uppercase tracking-wide text-earth/60">
            {item.label}
          </div>
          <div className="mt-1 text-2xl font-semibold text-earth">
            {item.value}
          </div>
        </div>
      ))}
    </div>
  );
}