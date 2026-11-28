import { useState } from 'react';

// Abhi sirf text box hai. Mic button baad me isi component me aayega.
function VoiceInput({ onSubmit, disabled }) {
  const [text, setText] = useState('');

  function handleSubmit(event) {
    event.preventDefault(); // page reload hone se roko
    if (!text.trim()) return;
    onSubmit(text.trim());
    setText('');
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <label htmlFor="command" className="text-lg font-semibold text-slate-800">
        Update likhein
      </label>
      <input
        id="command"
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={disabled}
        placeholder="Jaise: Project A do din late ho gaya"
        className="mt-3 w-full rounded-xl border border-slate-300 px-4 py-3 text-lg
                   focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
      />
      <button
        type="submit"
        disabled={disabled}
        className="mt-3 w-full rounded-xl bg-blue-600 px-4 py-3 text-xl font-semibold
                   text-white hover:bg-blue-700 disabled:opacity-50"
      >
        Bhejo
      </button>
    </form>
  );
}

export default VoiceInput;