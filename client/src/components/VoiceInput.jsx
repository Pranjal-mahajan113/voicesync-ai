import { useEffect, useRef, useState } from 'react';

// Browser ka speech recognition (Chrome me webkit naam se milta hai)
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

// Neeche ke sample commands (sab hamare parser se chalte hain)
const SAMPLES = [
  'Project A do din late ho gaya',
  'Project B ka material aa gaya',
  'Project C 3 din delay',
  'Project A 10 din delay',
];

function VoiceInput({ lang, onSubmit, disabled, replyText }) {
  const [text, setText] = useState('');              // text box ka content
  const [listening, setListening] = useState(false);  // mic chal raha hai ya nahi
  const [transcript, setTranscript] = useState('');  // jo suna wo (live)
  const [micMessage, setMicMessage] = useState('');  // mic ki dikkat ka sandesh
  const [showBox, setShowBox] = useState(true);       // text box dikhana hai ya nahi

  const recognitionRef = useRef(null);
  const supported = Boolean(SpeechRecognition);

  // Hamesha sabse naya onSubmit yaad rakho (purane context ki bug se bachne ke liye)
  const onSubmitRef = useRef(onSubmit);
  onSubmitRef.current = onSubmit;

  // Page chhodte waqt mic band kar do
  useEffect(() => {
    return () => recognitionRef.current?.abort();
  }, []);

  function startListening() {
    if (!supported) return;
    setMicMessage('');
    setTranscript('');

    const recognition = new SpeechRecognition();
    recognition.lang = lang;
    recognition.interimResults = true; // bolte bolte live text milega
    recognitionRef.current = recognition;

    let heard = '';
    let failed = false;

    recognition.onstart = () => setListening(true);

    recognition.onresult = (event) => {
      heard = Array.from(event.results).map((r) => r[0].transcript).join('');
      setTranscript(heard);
    };

    recognition.onerror = (event) => {
      failed = true;
      if (event.error === 'not-allowed') {
        setMicMessage('Mic ki permission band hai. Browser me allow karein.');
      } else if (event.error === 'no-speech') {
        setMicMessage('Awaaz saaf nahi aayi, dobara boliye.');
      } else {
        setMicMessage('Mic me dikkat aayi. Neeche likhkar bhejein.');
      }
    };

    // Bolna khatam: text mila to server ko bhejo
    recognition.onend = () => {
      setListening(false);
      if (heard.trim()) {
        onSubmitRef.current(heard.trim());
      } else if (!failed) {
        setMicMessage('Awaaz saaf nahi aayi, dobara boliye.');
      }
    };

    recognition.start();
  }

  function stopListening() {
    recognitionRef.current?.stop(); // ab tak ka suna hua bhej diya jayega
  }

  // Text box ya sample chip se command bhejna
  function send(value) {
    const clean = value.trim();
    if (!clean) return;
    setTranscript(clean);
    setMicMessage('');
    onSubmit(clean);
  }

  function handleSubmit(event) {
    event.preventDefault(); // page reload hone se roko
    send(text);
    setText('');
  }

  return (
    <div className="space-y-3">
      {/* Bada mic button */}
      {supported ? (
        <button
          type="button"
          onClick={listening ? stopListening : startListening}
          disabled={disabled}
          className={`flex min-h-[64px] w-full items-center justify-center gap-3 rounded-2xl border px-5 py-3 text-white shadow-sm transition active:scale-[0.99] disabled:opacity-50 ${
            listening
              ? 'animate-pulse border-red-500 bg-red-600'
              : 'border-orange-500 bg-[#EA580C] hover:bg-orange-700'
          }`}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
            </svg>
          </span>
          <div className="text-left">
            <div className="text-lg font-extrabold leading-tight tracking-tight">
              {listening ? 'Listening...' : 'Speak to Update'}
            </div>
            <div className="text-xs font-medium text-orange-100">
              {listening ? 'Bol chuke to dobara dabayein' : 'Tap & speak in Hindi or English'}
            </div>
          </div>
        </button>
      ) : (
        <p className="rounded-xl bg-amber-50 p-3 text-sm font-semibold text-amber-800">
          Is browser me voice nahi chalta. Chrome ya Edge use karein, ya neeche likhein.
        </p>
      )}

      {/* Live transcript aur assistant ka jawab */}
      <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-3.5 text-white">
        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className={`h-2 w-2 rounded-full ${listening ? 'animate-pulse bg-red-500' : 'bg-[#EA580C]'}`} />
            <span>Live Transcript</span>
          </span>
          <span className="font-mono text-orange-400">{lang}</span>
        </div>

        <p className="mt-1.5 text-sm font-semibold leading-snug sm:text-base">
          {transcript ? `“${transcript}”` : <span className="text-slate-500">Mic dabakar boliye...</span>}
        </p>
        {micMessage && <p className="mt-1.5 text-xs font-bold text-orange-300">{micMessage}</p>}

        {replyText && (
          <div className="mt-2.5 flex items-start gap-2 border-t border-slate-800 pt-2.5">
            <span className="mt-0.5 shrink-0 rounded bg-[#EA580C] px-1.5 py-0.5 text-[10px] font-extrabold uppercase text-white">
              Reply
            </span>
            <p className="text-xs font-semibold leading-snug text-slate-200 sm:text-sm">{replyText}</p>
          </div>
        )}
      </div>

      {/* Text fallback aur sample commands */}
      <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-3">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
            Text Fallback &amp; Samples
          </span>
          <button
            type="button"
            onClick={() => setShowBox(!showBox)}
            className="min-h-[40px] rounded-lg px-2.5 text-xs font-bold text-[#0F172A] transition hover:bg-slate-200/70"
          >
            {showBox ? 'Hide Box' : 'Show Box'}
          </button>
        </div>

        {showBox && (
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              disabled={disabled}
              placeholder="Mic na chale to yahan likhein..."
              className="min-h-[56px] min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-semibold text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F172A] focus:outline-none"
            />
            <button
              type="submit"
              disabled={disabled}
              className="min-h-[56px] shrink-0 rounded-xl bg-[#0F172A] px-4 text-sm font-extrabold text-white transition hover:bg-slate-800 disabled:opacity-50"
            >
              Send
            </button>
          </form>
        )}

        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {SAMPLES.map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => send(sample)}
              disabled={disabled}
              className="min-h-[56px] min-w-[46%] flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-left text-xs font-bold text-[#0F172A] transition hover:border-[#EA580C] hover:bg-orange-50 disabled:opacity-50"
            >
              “{sample}”
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default VoiceInput;