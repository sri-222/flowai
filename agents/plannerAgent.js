const planBlueprints = [
  {
    id: 'discovery',
    title: 'Discovery & Requirements',
    team: 'Product Strategy',
    owner: 'Head of Strategy',
    ownerEmail: 'strategy@flowmind.ai',
    descriptionTemplate: (task, deliverables) =>
      `Capture the objectives, KPIs, and stakeholder expectations outlined in the task. Document how ${deliverables} will serve the business goals.`,
    standard: 'OKR-ready intake'
  },
  {
    id: 'research',
    title: 'Research & Data',
    team: 'Insights',
    owner: 'Insights Lead',
    ownerEmail: 'insights@flowmind.ai',
    descriptionTemplate: (task, deliverables) =>
      `Gather context, data, and precedent to support the ${deliverables}. Validate assumptions referenced in the task.`,
    standard: 'Evidence-backed analysis'
  },
  {
    id: 'delivery',
    title: 'Delivery & Communication',
    team: 'Execution',
    owner: 'Operations Director',
    ownerEmail: 'ops@flowmind.ai',
    descriptionTemplate: (task, deliverables) =>
      `Produce the ${deliverables} in the requested format, package the findings, and broadcast the outcomes to stakeholders.`,
    standard: 'Executive-ready reporting'
  }
];

const deliverablePatterns = [
  { regex: /summary/i, label: 'Project Summary' },
  { regex: /email/i, label: 'Executive Email' },
  { regex: /report/i, label: 'Report' },
  { regex: /plan/i, label: 'Action Plan' },
  { regex: /task/i, label: 'Task Checklist' }
];

function determineDeliverables(task) {
  const matches = deliverablePatterns
    .filter((pattern) => pattern.regex.test(task))
    .map((pattern) => pattern.label);
  if (matches.length) {
    return matches.join(' + ');
  }
  return 'Industry-grade deliverables';
}

function planTask(task) {
  const deliverables = determineDeliverables(task);
  const timestamp = new Date().toISOString();

  const steps = planBlueprints.map((blueprint, index) => {
    const description = blueprint.descriptionTemplate(task, deliverables);
    return {
      id: blueprint.id,
      title: blueprint.title,
      description,
      order: index + 1,
      focus: `${blueprint.standard} focus for ${deliverables}`,
      team: blueprint.team,
      owner: blueprint.owner,
      ownerEmail: blueprint.ownerEmail
    };
  });

  return {
    task,
    deliverables,
    generatedAt: timestamp,
    steps
  };
}

module.exports = {
  planTask
};
