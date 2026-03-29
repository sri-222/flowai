function generateAiContent({ prompt, context, tone, actionType }) {
  const summary = prompt || context || 'No prompt provided';
  if (actionType === 'compose_email') {
    return [
      `Subject: FlowMind update – ${tone} tone`,
      'Hi team,',
      '',
      `${summary}`,
      '',
      'Plan overview:',
      `• ${context || 'No additional context'}`,
      '',
      'Best,',
      'FlowMind AI'
    ].join('\n');
  }
  return `${tone} ${actionType}: ${summary}`;
}

module.exports = {
  generateAiContent
};
