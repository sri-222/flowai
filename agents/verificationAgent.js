const keywordMap = {
  summary: ['summary', 'project'],
  email: ['email', 'call to action'],
  default: ['summary', 'report']
};

async function verify(step, actionResult) {
  const keywords = keywordMap[step.id] || keywordMap.default;
  const normalized = actionResult.output.toLowerCase();
  const missing = keywords.filter((keyword) => !normalized.includes(keyword));

  return {
    stepId: step.id,
    success: missing.length === 0,
    missing,
    notes: missing.length === 0 ? 'Verification passed.' : `Missing keywords: ${missing.join(', ')}`
  };
}

module.exports = {
  verify
};
