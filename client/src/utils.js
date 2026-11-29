// Date ke chhote helper functions (kai components me kaam aate hain)

// "2026-12-07" ko "7 Dec" banata hai
export function formatDate(dateStr) {
  return new Date(`${dateStr}T00:00:00Z`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });
}

// "2026-12-05" me 2 din jodta hai -> "2026-12-07" (server jaisa hi hisaab)
export function addDays(dateStr, days) {
  const d = new Date(`${dateStr}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}