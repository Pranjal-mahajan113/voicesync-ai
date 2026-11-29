import { addDays, formatDate } from '../utils';

// Haan/Nahi card. 7 din se zyada delay par laal "risky" roop me dikhta hai.
function Confirmation({ message, data, project, onYes, onNo, busy }) {
  const risky = data.intent === 'DELAY' && data.days > 7;

  return (
    <div className="rounded-2xl border-2 border-[#0F172A] bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <span
          className={`rounded-md px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white ${
            risky ? 'bg-red-600' : 'bg-[#0F172A]'
          }`}
        >
          {risky ? 'Risky Delay (>7 Days)' : 'Confirm Update'}
        </span>
        <span className="text-xs font-semibold text-slate-500">Haan ya Nahi dabayein</span>
      </div>

      <p className="mt-2 text-base font-extrabold leading-snug text-[#0F172A]">{message}</p>

      {/* Nayi date ka andaaza */}
      {project && (
        <p className="tabular-nums-strict mt-1 text-xs font-semibold text-slate-600">
          {data.intent === 'DELAY' ? (
            <>
              Revised Delivery:{' '}
              <span className="font-bold text-[#EA580C]">
                {formatDate(addDays(project.deliveryDate, data.days))}
              </span>{' '}
              (Abhi: {formatDate(project.deliveryDate)})
            </>
          ) : (
            'Material received mark hoga'
          )}
        </p>
      )}

      {risky && (
        <div className="mt-2.5 rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-xs font-bold text-red-800">
          Ye {data.days} din ka delay hai. Pakka?
        </div>
      )}

      <div className="mt-3.5 grid grid-cols-2 gap-2.5">
        <button
          onClick={onYes}
          disabled={busy}
          className="flex min-h-[56px] items-center justify-center gap-1.5 rounded-xl bg-[#EA580C] text-base font-extrabold text-white transition hover:bg-orange-700 active:scale-[0.99] disabled:opacity-50"
        >
          <span>✓</span>
          <span>{risky ? 'Pakka Haan' : 'Haan'}</span>
        </button>
        <button
          onClick={onNo}
          disabled={busy}
          className="flex min-h-[56px] items-center justify-center gap-1.5 rounded-xl border-2 border-[#0F172A] bg-white text-base font-extrabold text-[#0F172A] transition hover:bg-slate-100 active:scale-[0.99] disabled:opacity-50"
        >
          <span>✕</span>
          <span>Nahi</span>
        </button>
      </div>
    </div>
  );
}

export default Confirmation;