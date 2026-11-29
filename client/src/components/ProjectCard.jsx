import { formatDate } from '../utils';

// Status ke hisaab se rang. Poore class naam likhe hain, taaki Tailwind unhe pehchane.
const STYLES = {
  green: {
    card: 'border-emerald-600', badge: 'bg-emerald-600 text-white', label: 'On Track',
    box: 'bg-emerald-50/80 border-emerald-200', revised: 'text-emerald-700',
    chip: 'bg-emerald-100 border-emerald-300 text-emerald-900',
  },
  amber: {
    card: 'border-amber-500', badge: 'bg-amber-500 text-[#0F172A]', label: 'At Risk',
    box: 'bg-amber-50 border-amber-200', revised: 'text-amber-900',
    chip: 'bg-amber-100 border-amber-300 text-amber-950',
  },
  red: {
    card: 'border-red-600', badge: 'bg-red-600 text-white', label: 'Delayed',
    box: 'bg-red-50 border-red-200', revised: 'text-red-700',
    chip: 'bg-red-100 border-red-300 text-red-900',
  },
};

function ProjectCard({ project }) {
  const s = STYLES[project.status];

  return (
    <article className={`rounded-2xl border-2 bg-white p-4 ${s.card}`}>
      {/* Upar: naam, vendor aur status badge */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-base font-extrabold text-[#0F172A]">
            Project {project.id}: {project.name}
          </h3>
          <p className="mt-0.5 text-xs font-semibold text-slate-600">
            Vendor: <span className="text-[#0F172A]">{project.vendor}</span>
          </p>
        </div>
        <span className={`shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide ${s.badge}`}>
          {s.label}
        </span>
      </div>

      {/* Planned aur revised date */}
      <div className={`tabular-nums-strict mt-3 flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-bold ${s.box}`}>
        <span className="text-slate-600">
          Due: <strong className="text-[#0F172A]">{formatDate(project.plannedDate)}</strong>
        </span>
        {project.delayDays > 0 ? (
          <span className={s.revised}>
            Revised: <strong className="underline">{formatDate(project.deliveryDate)} (+{project.delayDays}d)</strong>
          </span>
        ) : (
          <span className={s.revised}>No delay</span>
        )}
      </div>

      {/* Material ki halat (hamara server sirf material track karta hai) */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {project.materialReceived ? (
          <span className="rounded-lg border border-emerald-300 bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-900">
            ✓ Material Received
          </span>
        ) : project.delayDays > 0 ? (
          <span className={`rounded-lg border px-2.5 py-1 text-xs font-bold ${s.chip}`}>
            ! Material Delivery (+{project.delayDays}d)
          </span>
        ) : (
          <span className="rounded-lg border border-slate-300 bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
            ○ Material Delivery
          </span>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;