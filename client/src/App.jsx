import { useEffect, useState } from 'react';
import { getProjects, getHistory, parseCommand, saveUpdate } from './api';
import { speak } from './speech';
import VoiceInput from './components/VoiceInput';
import Confirmation from './components/Confirmation';
import ProjectCard from './components/ProjectCard';
import PendingList from './components/PendingList';
import Timeline from './components/Timeline';
import ActivityHistory from './components/ActivityHistory';

// Header ke language buttons
const LANGS = [
  { code: 'hi-IN', name: 'हिंदी' },
  { code: 'en-IN', name: 'English' },
];

// Neeche ke tabs
const TABS = [
  { key: 'projects', label: 'Projects' },
  { key: 'pending', label: 'Pending' },
  { key: 'timeline', label: 'Timeline' },
  { key: 'history', label: 'Updates' },
];

function App() {
  const [projects, setProjects] = useState([]);   // server se aaye projects
  const [history, setHistory] = useState([]);     // activity history
  const [error, setError] = useState('');         // error ka message
  const [reply, setReply] = useState(null);       // server ka aakhri jawab { status, message, data }
  const [context, setContext] = useState(null);   // adhoori baat, agle jawab ke saath bhejte hain
  const [notice, setNotice] = useState('');       // "Update ho gaya" jaisa sandesh
  const [busy, setBusy] = useState(false);        // request chal rahi ho to buttons band
  const [lang, setLang] = useState('hi-IN');      // mic ki bhasha
  const [tab, setTab] = useState('projects');     // kaunsa tab khula hai

  // Projects aur history dono laata hai (dashboard refresh bhi yahi karta hai)
  async function loadData() {
    try {
      const [projectList, historyList] = await Promise.all([getProjects(), getHistory()]);
      setProjects(projectList);
      setHistory(historyList);
      setError('');
    } catch {
      setError('Server se connect nahi ho paya');
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  // Supervisor ne bola ya likha: server se samjhwao
  async function handleCommand(text) {
    setBusy(true);
    setNotice('');
    setError('');
    try {
      const result = await parseCommand(text, context);
      setReply(result);
      // CONFIRM par context saaf, warna adhoori baat yaad rakho
      setContext(result.status === 'CONFIRM' ? null : result.data);
      speak(result.message); // server ka sawaal bolkar sunao
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  // "Haan": ab asli update save hoga
  async function handleYes() {
    setBusy(true);
    try {
      const saved = await saveUpdate(reply.data);
      setNotice(saved.message);
      speak('Update ho gaya.');
      setReply(null);
      setContext(null);
      await loadData(); // dashboard naya data dikhaye
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  // "Nahi": kuch mat badlo
  function handleNo() {
    setReply(null);
    setContext(null);
    setNotice('Theek hai, kuch nahi badla.');
    speak('Theek hai, kuch nahi badla.');
  }

  // Pending tab ka "Mark Received" button: upar confirm card dikhane ke liye scroll
  function markReceived(id) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    handleCommand(`Project ${id} material aa gaya`);
  }

  // Confirm card ke liye wahi project dhundho jiska update hone wala hai
  const confirmProject =
    reply?.status === 'CONFIRM' ? projects.find((p) => p.id === reply.data.project) : null;

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[480px] flex-col border-x border-slate-200 bg-white pb-24 text-[#0F172A] antialiased">
      {/* 1. Header: brand aur bhasha chunna */}
      <header className="sticky top-0 z-30 bg-[#0F172A] px-4 pb-3.5 pt-4 text-white shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EA580C]">
            <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-extrabold leading-none tracking-tight">VoiceSync AI</h1>
              <span className="rounded-md border border-[#EA580C]/50 bg-[#EA580C]/20 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-orange-300">
                Shop-Floor
              </span>
            </div>
            <p className="mt-0.5 text-xs font-medium text-slate-300">Material &amp; Delay Voice Assistant</p>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900 p-1" role="group" aria-label="Language">
          {LANGS.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => setLang(l.code)}
              className={`flex min-h-[44px] flex-col items-center justify-center rounded-lg text-xs font-extrabold leading-tight transition ${
                lang === l.code ? 'bg-[#EA580C] text-white' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <span>{l.name}</span>
              <span className="font-mono text-[10px] opacity-80">{l.code}</span>
            </button>
          ))}
        </div>
      </header>

      {error && (
        <p className="mx-4 mt-3 rounded-xl border border-red-300 bg-red-50 p-3 text-sm font-bold text-red-800">
          {error}
        </p>
      )}

      {/* 2. Voice console aur confirmation */}
      <section className="space-y-3 border-b border-slate-200 bg-white px-4 pb-4 pt-4">
        <VoiceInput
          lang={lang}
          onSubmit={handleCommand}
          disabled={busy}
          replyText={reply ? reply.message : notice}
        />

        {/* Sab kuch mil gaya: Haan/Nahi card */}
        {reply?.status === 'CONFIRM' && (
          <Confirmation
            message={reply.message}
            data={reply.data}
            project={confirmProject}
            onYes={handleYes}
            onNo={handleNo}
            busy={busy}
          />
        )}

        {/* Kuch kam hai: server ka sawaal (aur intent na mile to buttons) */}
        {reply && reply.status !== 'CONFIRM' && (
          <div className="rounded-2xl border-2 border-[#0F172A] bg-white p-4">
            <p className="text-base font-extrabold leading-snug text-[#0F172A]">{reply.message}</p>
            {reply.status === 'UNCLEAR' && (
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <button
                  onClick={() => handleCommand('delay')}
                  disabled={busy}
                  className="min-h-[56px] rounded-xl bg-[#EA580C] text-base font-extrabold text-white hover:bg-orange-700 disabled:opacity-50"
                >
                  Delay
                </button>
                <button
                  onClick={() => handleCommand('material aa gaya')}
                  disabled={busy}
                  className="min-h-[56px] rounded-xl border-2 border-[#0F172A] bg-white text-base font-extrabold text-[#0F172A] hover:bg-slate-100 disabled:opacity-50"
                >
                  Material aa gaya
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* 3. Tabs ka content */}
      <main className="space-y-6 px-4 pt-4">
        {tab === 'projects' && (
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#0F172A]">Project Status</h2>
              <span className="text-xs font-semibold text-slate-500">{projects.length} Active</span>
            </div>
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </section>
        )}

        {tab === 'pending' && <PendingList projects={projects} onMarkReceived={markReceived} busy={busy} />}
        {tab === 'timeline' && <Timeline projects={projects} />}
        {tab === 'history' && <ActivityHistory history={history} />}
      </main>

      {/* 4. Neeche ka navigation */}
      <nav
        className="fixed bottom-0 left-1/2 z-30 grid w-full max-w-[480px] -translate-x-1/2 grid-cols-4 gap-1 border-t border-slate-200 bg-white px-2 py-1.5 shadow-[0_-4px_12px_rgba(15,23,42,0.06)]"
        aria-label="Bottom Navigation"
      >
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`min-h-[56px] rounded-xl text-xs transition ${
              tab === t.key ? 'bg-[#0F172A] font-extrabold text-white' : 'font-bold text-[#0F172A] hover:bg-slate-100'
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  );
}

export default App;