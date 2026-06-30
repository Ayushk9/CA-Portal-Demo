const config = {
  pending: { label: 'Pending', className: 'bg-orange-100 text-orange-700 border border-orange-200' },
  cleared: { label: 'Cleared', className: 'bg-green-100 text-green-700 border border-green-200' },
  overdue: { label: 'Overdue', className: 'bg-red-100 text-red-700 border border-red-200' },
};

export default function StatusBadge({ status }) {
  const cfg = config[status] || config.pending;
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${cfg.className}`}>
      {cfg.label}
    </span>
  );
}
