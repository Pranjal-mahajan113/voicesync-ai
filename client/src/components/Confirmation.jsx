// Server ka sawaal aur Haan/Nahi buttons
function Confirmation({ message, onYes, onNo, busy }) {
  return (
    <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5 shadow-sm">
      <p className="text-xl font-semibold text-slate-800">{message}</p>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          onClick={onYes}
          disabled={busy}
          className="rounded-xl bg-emerald-500 px-4 py-4 text-xl font-bold text-white
                     hover:bg-emerald-600 disabled:opacity-50"
        >
          Haan
        </button>
        <button
          onClick={onNo}
          disabled={busy}
          className="rounded-xl bg-slate-200 px-4 py-4 text-xl font-bold text-slate-700
                     hover:bg-slate-300 disabled:opacity-50"
        >
          Nahi
        </button>
      </div>
    </div>
  );
}

export default Confirmation;