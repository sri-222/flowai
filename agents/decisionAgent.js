const tonePalette = ['insightful', 'collaborative', 'analytical'];

function decide(step, data) {
  const tone = tonePalette[step.order % tonePalette.length];
  const actionType = step.id === 'delivery' ? 'compose_email' : 'write_summary';

  return {
    stepId: step.id,
    actionType,
    tone,
    directive: `Use the ${tone} tone while fulfilling ${step.title} using metric ${data.metrics.velocity}.`,
    focus: data.insight
  };
}

module.exports = {
  decide
};
