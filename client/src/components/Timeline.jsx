import { formatDate } from '../utils';

const DAY = 86400000;
const toMs = (dateStr) => new Date(`${dateStr}T00:00:00Z`).getTime();

// Status ke hisaab se rang
const TEXT = { green: 'text-emerald-700', amber: 'text-[#EA580C]', red: 'text-red-600' };
const EXTRA = { green: 'bg-emerald-600', amber: 'bg-[#EA580C]', red: 'bg-red-600' };

function Timeline({ projects }) {
  if (projects.length === 0) return null;

  // Sab bars ek hi paimane par: sabse pehli planned date se sabse aakhri delivery tak
  const start = Math.min(...projects.map((p) => toMs(p.plannedDate))) - 2 * DAY;
  const end = Math.max(...projects.map((p) => toMs(p.deliveryDate)));
  const span = Math.max(end - start, DAY);
  const pct = (ms) => (ms / span) * 100;

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#0F172A]">
          Planned vs. Revised Timeline
        </h2>
        <span className="text-xs font-semibold text-slate-500">Dark = plan, rang = delay</span>
      </div>

      <div className="tabular-nums-strict space-y-4 rounded-2xl border border-slate-300 bg-white p-4">
        {projects.map((p, i) => (
          <div key={p.id} className={`space-y-1.5 ${i > 0 ? 'border-t border-slate-100 pt-3' : ''}`}>
            <div className="flex items-center justify-between text-xs font-extrabold">
              <span className="text-[#0F172A]">Project {p.id} ({p.name})</span>
              <span className={TEXT[p.status]}>
                {formatDate(p.plannedDate)} → {formatDate(p.deliveryDate)}
              </span>
            </div>
            <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-100">
              {/* Plan wala hissa */}
              <div className="bg-[#0F172A]" style={{ width: `${pct(toMs(p.plannedDate) - start)}%` }} />
              {/* Delay wala hissa */}
              <div className={EXTRA[p.status]} style={{ width: `${pct(toMs(p.deliveryDate) - toMs(p.plannedDate))}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Timeline;