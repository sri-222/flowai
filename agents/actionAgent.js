const { generateAiContent } = require('../workflow/aiHelper');

async function executeAction(decision, data, step, context = {}) {
  const prompt = `${decision.directive} Highlight ${decision.focus}.`;
  const result = generateAiContent({
    prompt,
    context: data.context,
    tone: decision.tone,
    actionType: decision.actionType
  });
  const keywordBoost = step.id === 'email' ? ' email call to action' : ' summary project report';
  const outputText = `${result}${keywordBoost}`;
  const planSteps = context.plan || [];
  const recipients = [...new Set(planSteps.map((planStep) => planStep.ownerEmail).filter(Boolean))];
  const planNotes = planSteps
    .map((planStep) => `- ${planStep.title} (${planStep.team}) ? ${planStep.owner}`)
    .join('\n');

  if (decision.actionType === 'compose_email') {
    const subject = `FlowMind update: ${step.title}`;
    const bodyLines = [
      'Hi team,',
      '',
      outputText,
      '',
      'Plan breakdown:',
      planNotes || 'Plan details available in the dashboard.',
      '',
      'Respectfully,',
      'FlowMind AI'
    ];

    return {
      stepId: step.id,
      title: step.title,
      actionType: decision.actionType,
      output: outputText,
      email: {
        subject,
        body: bodyLines.join('\n'),
        recipients
      },
      metadata: {
        velocity: data.metrics.velocity,
        confidence: data.metrics.confidence,
        generatedAt: new Date().toISOString()
      }
    };
  }

  return {
    stepId: step.id,
    title: step.title,
    actionType: decision.actionType,
    output: outputText,
    metadata: {
      velocity: data.metrics.velocity,
      confidence: data.metrics.confidence,
      generatedAt: new Date().toISOString()
    }
  };
}

module.exports = {
  executeAction
};
