const loggerAgent = require('./loggerAgent');

const MAX_RETRIES = 2;

async function handleVerificationFailure(step, attempt, verification) {
  const willRetry = attempt < MAX_RETRIES;
  await loggerAgent.log(
    'MonitorAgent',
    step,
    willRetry ? 'warning' : 'error',
    willRetry
      ? `Retrying step (attempt ${attempt + 1}) after verification failure: ${verification.notes}`
      : `Max retries reached for ${step.title || step.id}`,
    { missing: verification.missing, attempt }
  );
  return willRetry;
}

module.exports = {
  handleVerificationFailure,
  MAX_RETRIES
};
