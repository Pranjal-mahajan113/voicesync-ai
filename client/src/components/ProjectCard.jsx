// Status ke hisaab se rang aur label (light theme)
const STATUS_STYLES = {
  green: { badge: 'bg-emerald-100 text-emerald-800', border: 'border-emerald-200', label: 'On track' },
  amber: { badge: 'bg-amber-100 text-amber-800', border: 'border-amber-200', label: 'At risk' },
  red: { badge: 'bg-rose-100 text-rose-800', border: 'border-rose-200', label: 'Delayed' },
};

// "2026-12-07" ko "7 Dec" banata hai
function formatDate(dateStr) {
  return new Date(`${dateStr}T00:00:00Z`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });
}

function ProjectCard({ project }) {
  const style = STATUS_STYLES[project.status];

  return (
    <div className={`rounded-2xl border bg-white p-5 shadow-sm ${style.border}`}>
      {/* Upar: project ka naam aur status badge */}
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-xl font-semibold text-slate-800">
          Project {project.id}: {project.name}
        </h2>
        <span className={`rounded-full px-3 py-1 text-sm font-medium ${style.badge}`}>
          {style.label}
        </span>
      </div>

      {/* Vendor aur dates */}
      <p className="mt-2 text-slate-600">Vendor: {project.vendor}</p>
      <p className="mt-1 text-lg text-slate-800">
        Delivery: <span className="font-semibold">{formatDate(project.deliveryDate)}</span>
      </p>

      {/* Delay ho to purani date aur din dikhao */}
      {project.delayDays > 0 && (
        <p className="mt-1 text-sm text-slate-500">
          Planned: {formatDate(project.plannedDate)} · Delay: {project.delayDays} day(s)
        </p>
      )}

      {/* Material aa gaya ho to batao */}
      {project.materialReceived && (
        <p className="mt-2 text-sm font-medium text-emerald-700">Material received</p>
      )}
    </div>
  );
}

export default ProjectCard;