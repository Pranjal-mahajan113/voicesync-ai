
const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', 'data', 'data.json');

function readData() {
  const fileContent = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(fileContent);
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

// "2026-12-05" me 2 din jodta hai -> "2026-12-07"
function addDays(dateStr, days) {
  const d = new Date(`${dateStr}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function badRequest(message) {
  return Object.assign(new Error(message), { statusCode: 400 });
}

function getAllProjects() {
  const data = readData();

  return data.projects.map((project) => {
    const planned = new Date(`${project.plannedDate}T00:00:00Z`);
    const delivery = new Date(`${project.deliveryDate}T00:00:00Z`);

    const delayDays = Math.round(
      (delivery - planned) / 86400000
    );

    const status =
      delayDays >= 3 ? 'red' :
      delayDays >= 1 ? 'amber' :
      'green';

    return {
      ...project,
      delayDays,
      status
    };
  });
}

function getHistory() {
  return readData().history;
}
function applyUpdate({ project, intent, days }) {
  const data = readData();
  const target = data.projects.find((p) => p.id === project);
  if (!target) throw badRequest('Unknown project');

  let message;
  if (intent === 'DELAY') {
    if (!Number.isInteger(days) || days < 1 || days > 60) {
      throw badRequest('days must be a whole number from 1 to 60');
    }
    const oldDate = target.deliveryDate;
    target.deliveryDate = addDays(oldDate, days);
    message = `Project ${project} delivery moved ${days} day(s): ${oldDate} to ${target.deliveryDate}`;
  } else if (intent === 'RECEIVED') {
    target.materialReceived = true;
    message = `Project ${project} material received`;
  } else {
    throw badRequest('Unknown intent');
  }

  data.history.unshift({
    time: new Date().toISOString(),
    project,
    intent,
    days: intent === 'DELAY' ? days : null,
    message,
  });
  data.history = data.history.slice(0, 50);
  writeData(data);

  return {
    message,
    project: getAllProjects().find((p) => p.id === project),
  };
}
module.exports = {
  getAllProjects,
  getHistory,
  applyUpdate,
  addDays

};
