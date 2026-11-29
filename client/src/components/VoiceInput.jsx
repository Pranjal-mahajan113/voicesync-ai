import { useEffect, useRef, useState } from 'react';

// Browser ka speech recognition (Chrome me webkit naam se milta hai)
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

function VoiceInput({ onSubmit, disabled }) {
  const [text, setText] = useState('');             // text box ka content
  const [listening, setListening] = useState(false); // mic chal raha hai ya nahi
  const [transcript, setTranscript] = useState(''); // jo abhi sun rahe hain (live)
  const [lang, setLang] = useState('hi-IN');        // bolne ki bhasha
  const [micMessage, setMicMessage] = useState(''); // mic ki dikkat ka sandesh

  const recognitionRef = useRef(null);
  const supported = Boolean(SpeechRecognition);

  // Hamesha sabse naya onSubmit yaad rakho. Mic bolna khatam hone ke baad
  // purana onSubmit chalta to App ka purana "context" use hota (bug).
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

    // Jo suna wo jodkar screen par dikhao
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

    // Bolna khatam: text mila to server ko bhejo, nahi to dobara bolne ko kaho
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

  function handleSubmit(event) {
    event.preventDefault(); // page reload hone se roko
    if (!text.trim()) return;
    onSubmit(text.trim());
    setText('');
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      {/* Bhasha chunna */}
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-slate-800">Bolkar update karein</h2>
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          disabled={listening}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-700"
        >
          <option value="hi-IN">Hindi / Hinglish</option>
          <option value="en-IN">English</option>
        </select>
      </div>

      {/* Bada mic button */}
      {supported ? (
        <button
          onClick={listening ? stopListening : startListening}
          disabled={disabled}
          className={`mt-4 w-full rounded-2xl px-4 py-6 text-2xl font-bold text-white
                      shadow-sm disabled:opacity-50 ${
                        listening
                          ? 'animate-pulse bg-rose-500 hover:bg-rose-600'
                          : 'bg-orange-500 hover:bg-orange-600'
                      }`}
        >
          {listening ? 'Sun raha hoon... (rukne ke liye dabayein)' : 'Mic dabakar boliye'}
        </button>
      ) : (
        <p className="mt-4 rounded-xl bg-amber-50 p-3 text-amber-800">
          Is browser me voice nahi chalta. Chrome ya Edge use karein, ya neeche likhein.
        </p>
      )}

      {/* Live transcript */}
      {transcript && (
        <p className="mt-3 rounded-xl bg-slate-50 p-3 text-lg text-slate-700">
          <span className="text-sm text-slate-400">Aapne kaha: </span>
          {transcript}
        </p>
      )}

      {/* Mic ki dikkat ka sandesh */}
      {micMessage && <p className="mt-3 text-rose-600">{micMessage}</p>}

      {/* Text fallback: mic na chale to yahan likho */}
      <form onSubmit={handleSubmit} className="mt-5 border-t border-slate-100 pt-4">
        <label htmlFor="command" className="text-slate-600">
          Ya yahan likhein
        </label>
        <div className="mt-2 flex gap-2">
          <input
            id="command"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={disabled}
            placeholder="Jaise: Project A do din late ho gaya"
            className="min-w-0 flex-1 rounded-xl border border-slate-300 px-4 py-3 text-lg
                       focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
          <button
            type="submit"
            disabled={disabled}
            className="rounded-xl bg-blue-600 px-5 py-3 text-lg font-semibold text-white
                       hover:bg-blue-700 disabled:opacity-50"
          >
            Bhejo
          </button>
        </div>
      </form>
    </div>
  );
}

export default VoiceInput;