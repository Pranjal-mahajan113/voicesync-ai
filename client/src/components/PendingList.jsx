import { formatDate } from '../utils';

// Status ke hisaab se project ka chhota badge
const BADGE = {
  green: 'bg-[#0F172A] text-white',
  amber: 'bg-amber-500 text-[#0F172A]',
  red: 'bg-red-600 text-white',
};

// Wo projects jinka material abhi nahi aaya
function PendingList({ projects, onMarkReceived, busy }) {
  const pending = projects.filter((p) => !p.materialReceived);

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#0F172A]">
          Pending Deliveries &amp; Delays
        </h2>
        <span className="rounded-full bg-[#EA580C] px-2.5 py-0.5 text-xs font-extrabold text-white">
          {pending.length}
        </span>
      </div>

      {pending.length === 0 && (
        <p className="rounded-2xl border border-slate-300 bg-white p-4 text-sm font-semibold text-slate-500">
          Sab ka material aa gaya.
        </p>
      )}

      {pending.map((p) => (
        <div key={p.id} className="flex items-center justify-between gap-3 rounded-2xl border border-slate-300 bg-white p-4">
          <div>
            <div className="flex items-center gap-2">
              <span className={`rounded px-2 py-0.5 text-[10px] font-extrabold uppercase ${BADGE[p.status]}`}>
                Project {p.id}
              </span>
              <span className="text-sm font-extrabold text-[#0F172A]">
                Material Delivery{p.delayDays > 0 ? ' Delayed' : ''}
              </span>
            </div>
            <p className="tabular-nums-strict mt-1 text-xs font-semibold text-slate-600">
              {p.vendor} • {p.delayDays > 0 ? `Revised ${formatDate(p.deliveryDate)} (+${p.delayDays}d)` : `Due ${formatDate(p.deliveryDate)}`}
            </p>
          </div>
          {/* Button dabane par bhi wahi confirm card aayega */}
          <button
            type="button"
            onClick={() => onMarkReceived(p.id)}
            disabled={busy}
            className="min-h-[56px] shrink-0 rounded-xl border border-slate-300 bg-slate-100 px-3.5 text-xs font-extrabold text-[#0F172A] transition hover:border-[#EA580C] hover:bg-orange-50 disabled:opacity-50"
          >
            Mark Received
          </button>
        </div>
      ))}
    </section>
  );
}

export default PendingList;