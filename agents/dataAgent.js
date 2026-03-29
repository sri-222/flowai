const sampleNotes = [
  'Leadership is focused on rapid mobilization',
  'Stakeholders expect measurable KPIs and transparency',
  'Legacy systems contribute to operational friction across teams'
];

async function collectData(step, context = {}) {
  const transcript = (context.transcript || sampleNotes.join('. ')).trim();
  const sentences = transcript.split(/\.\s*/).filter(Boolean);
  const snippet = sentences[(step.order - 1) % sentences.length] || transcript;
  const metrics = {
    velocity: `${(Math.random() * 75 + 25).toFixed(0)}%`,
    confidence: `${(Math.random() * 20 + 80).toFixed(0)}%`
  };

  return {
    stepId: step.id,
    insight: snippet,
    metrics,
    context: `Transcript snippet: ${snippet}`,
    transcript
  };
}

module.exports = {
  collectData
};
