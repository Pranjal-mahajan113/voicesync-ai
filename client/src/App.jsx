import { useEffect, useState } from "react";
import { getProjects, getHistory, parseCommand, saveUpdate } from "./api";
import ProjectCard from "./components/ProjectCard";
import ActivityHistory from "./components/ActivityHistory";
import VoiceInput from "./components/VoiceInput";
import Confirmation from "./components/Confirmation";
import { speak } from "./speech";

function App() {
  const [projects, setProjects] = useState([]); // server se aaye projects
  const [history, setHistory] = useState([]); // activity history
  const [error, setError] = useState(""); // error ka message
  const [reply, setReply] = useState(null); // server ka aakhri jawab { status, message, data }
  const [context, setContext] = useState(null); // adhoori baat, agle jawab ke saath bhejte hain
  const [notice, setNotice] = useState(""); // "Update ho gaya" jaisa sandesh
  const [busy, setBusy] = useState(false); // request chal rahi ho to buttons band

  // Projects aur history dono laata hai (dashboard refresh bhi yahi karta hai)
  async function loadData() {
    try {
      const [projectList, historyList] = await Promise.all([
        getProjects(),
        getHistory(),
      ]);
      setProjects(projectList);
      setHistory(historyList);
      setError("");
    } catch {
      setError("Server se connect nahi ho paya");
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  // Supervisor ne text bheja: server se samjhwao
  async function handleCommand(text) {
    setBusy(true);
    setNotice("");
    try {
      const result = await parseCommand(text, context);
      setReply(result);
      // CONFIRM par context saaf, warna adhoori baat yaad rakho
      setContext(result.status === "CONFIRM" ? null : result.data);
      speak(result.message);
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
      speak("Update ho gaya.");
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
    setNotice("Theek hai, kuch nahi badla.");
    speak("Theek hai, kuch nahi badla.");
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 text-slate-800 sm:p-6">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-blue-600">VoiceSync AI</h1>
        <p className="mt-1 text-slate-600">Bolkar project update karein</p>

        {error && (
          <p className="mt-4 rounded-xl bg-rose-50 p-3 text-rose-700">
            {error}
          </p>
        )}

        {/* Command likhne ki jagah */}
        <div className="mt-6">
          <VoiceInput onSubmit={handleCommand} disabled={busy} />
        </div>

        {/* Update hone ke baad sandesh */}
        {notice && (
          <p className="mt-4 rounded-xl bg-emerald-50 p-3 font-medium text-emerald-800">
            {notice}
          </p>
        )}

        {/* Server ka jawab: confirm card ya sawaal */}
        {reply && reply.status === "CONFIRM" && (
          <div className="mt-4">
            <Confirmation
              message={reply.message}
              onYes={handleYes}
              onNo={handleNo}
              busy={busy}
            />
          </div>
        )}
        {reply && reply.status !== "CONFIRM" && (
          <p className="mt-4 rounded-xl border border-blue-200 bg-blue-50 p-4 text-xl font-semibold">
            {reply.message}
          </p>
        )}

        {/* Project cards */}
        <div className="mt-6 grid gap-4">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>

        <div className="mt-6">
          <ActivityHistory history={history} />
        </div>
      </div>
    </div>
  );
}

export default App;
