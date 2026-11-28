// "2026-12-01T10:30:00.000Z" ko "10:30 am" jaisa banata hai
function formatTime(isoString) {
  return new Date(isoString).toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
  });
}

function ActivityHistory({ history }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-800">Recent updates</h2>

      {/* Koi update nahi hua to khali sandesh dikhao */}
      {history.length === 0 ? (
        <p className="mt-3 text-slate-500">
          Abhi koi update nahi hai. Mic dabakar bolna shuru karein.
        </p>
      ) : (
        <ul className="mt-3 divide-y divide-slate-100">
          {/* Sirf pichhle 5 updates dikhao */}
          {history.slice(0, 5).map((item) => (
            <li key={item.time} className="py-2 text-slate-700">
              <span className="text-sm text-slate-400">{formatTime(item.time)}</span>
              <p>{item.message}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ActivityHistory;