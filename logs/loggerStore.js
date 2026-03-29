const fs = require('fs').promises;
const path = require('path');

const logFilePath = path.resolve(__dirname, 'workflow.log.json');

async function _ensureLogFile() {
  try {
    await fs.access(logFilePath);
  } catch (err) {
    await fs.writeFile(logFilePath, '[]', 'utf8');
  }
}

async function readLogs() {
  await _ensureLogFile();
  const raw = await fs.readFile(logFilePath, 'utf8');
  try {
    return JSON.parse(raw);
  } catch (err) {
    return [];
  }
}

async function appendLog(entry) {
  const logs = await readLogs();
  logs.push(entry);
  await fs.writeFile(logFilePath, JSON.stringify(logs, null, 2), 'utf8');
  return entry;
}

module.exports = {
  readLogs,
  appendLog
};
