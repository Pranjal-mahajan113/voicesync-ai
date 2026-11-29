// "2026-12-01T10:30:00.000Z" ko "10:30 am" jaisa banata hai
function formatTime(isoString) {
  return new Date(isoString).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
}

function ActivityHistory({ history }) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#0F172A]">
          Recent Voice Updates
        </h2>
        <span className="text-xs font-semibold text-slate-500">Activity Log</span>
      </div>

      {/* Koi update nahi hua to khali sandesh */}
      {history.length === 0 ? (
        <p className="rounded-2xl border border-slate-300 bg-white p-4 text-sm font-semibold text-slate-500">
          Abhi koi update nahi hai. Mic dabakar bolna shuru karein.
        </p>
      ) : (
        <div className="space-y-2.5">
          {history.slice(0, 10).map((item) => {
            const isDelay = item.intent === 'DELAY';
            return (
              <div key={item.time} className="rounded-2xl border border-slate-300 bg-white p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-md border px-2 py-0.5 text-[11px] font-extrabold ${
                      isDelay
                        ? 'border-orange-300 bg-orange-100 text-[#EA580C]'
                        : 'border-emerald-300 bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    Project {item.project} • {isDelay ? `+${item.days}d Delay` : 'Material Received'}
                  </span>
                  <span className="tabular-nums-strict font-mono text-[11px] font-semibold text-slate-500">
                    {formatTime(item.time)}
                  </span>
                </div>
                <p className="mt-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700">
                  {item.message}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default ActivityHistory;