const loggerStore = require('../logs/loggerStore');

async function log(agent, step, status, message, details = {}) {
  const entry = {
    timestamp: new Date().toISOString(),
    agent,
    step: step?.title || step?.id || 'workflow',
    status,
    message,
    details
  };
  await loggerStore.appendLog(entry);
  return entry;
}

module.exports = {
  log
};
