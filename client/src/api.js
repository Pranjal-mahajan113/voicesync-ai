// Saare server calls yahan rahenge, taaki components saaf rahein.

// Server se saare projects laata hai
export async function getProjects() {
  const res = await fetch('/api/projects');
  if (!res.ok) throw new Error('Could not load projects');
  const data = await res.json();
  return data.projects; // server ka jawab { success, count, projects } hai
}
// Server se activity history laata hai (sabse naya pehle)
export async function getHistory() {
  const res = await fetch('/api/history');
  if (!res.ok) throw new Error('Could not load history');
  const data = await res.json();
  return data.history; // server ka jawab { success, count, history } hai
}

// Text ko server se samjhwata hai (kuch save nahi hota).
// context = pichhli adhoori baat, taaki "do" jaisa akela jawab bhi samjhe.
export async function parseCommand(text, context) {
  const res = await fetch('/api/parse', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, context }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Could not understand');
  return data; // { status, message, data }
}

// "Haan" ke baad: asli update save karta hai
export async function saveUpdate(update) {
  const res = await fetch('/api/updates', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(update),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Could not save update');
  return data; // { message, project }
}