const plannerAgent = require('../agents/plannerAgent');
const dataAgent = require('../agents/dataAgent');
const decisionAgent = require('../agents/decisionAgent');
const actionAgent = require('../agents/actionAgent');
const verificationAgent = require('../agents/verificationAgent');
const loggerAgent = require('../agents/loggerAgent');
const monitorAgent = require('../agents/monitorAgent');
const loggerStore = require('../logs/loggerStore');

const workflowState = {
  status: 'idle',
  lastRun: null,
  currentStep: null,
  plan: [],
  outputs: [],
  context: {}
};

async function startWorkflow(task, context = {}) {
  workflowState.status = 'running';
  workflowState.lastRun = new Date().toISOString();
  workflowState.plan = [];
  workflowState.outputs = [];
  workflowState.currentStep = null;
  workflowState.context = context;

  try {
    const plan = plannerAgent.planTask(task);
    workflowState.plan = plan.steps;
    await loggerAgent.log('PlannerAgent', { title: 'Task Plan' }, 'info', 'Planner created steps', {
      task,
      steps: plan.steps.map((step) => step.title)
    });

    for (const step of workflowState.plan) {
      workflowState.currentStep = step.title;
      let success = false;
      let attempt = 0;

      while (!success) {
        attempt += 1;
        const data = await dataAgent.collectData(step, workflowState.context);
        await loggerAgent.log('ResearchAgent', step, 'info', 'Data collection complete', data);

        const decision = decisionAgent.decide(step, data);
        await loggerAgent.log('DecisionAgent', step, 'info', 'Decision made', decision);

        const actionResult = await actionAgent.executeAction(decision, data, step, {
          plan: workflowState.plan
        });
        await loggerAgent.log('ActionAgent', step, 'info', 'Action executed', actionResult.metadata);

        const verification = await verificationAgent.verify(step, actionResult);
        await loggerAgent.log(
          'VerificationAgent',
          step,
          verification.success ? 'info' : 'warning',
          verification.notes,
          verification
        );

        if (verification.success) {
          success = true;
          workflowState.outputs.push(actionResult);
        } else {
          const willRetry = await monitorAgent.handleVerificationFailure(step, attempt, verification);
          if (!willRetry) {
            workflowState.status = 'failed';
            throw new Error(`Verification failure for ${step.title}`);
          }
        }
      }
    }

    workflowState.status = 'completed';
    workflowState.currentStep = 'none';
    await loggerAgent.log('WorkflowEngine', { title: 'Complete' }, 'info', 'Workflow completed successfully', {
      outputs: workflowState.outputs.length
    });

    return {
      task,
      plan: workflowState.plan,
      outputs: workflowState.outputs,
      status: workflowState.status,
      lastRun: workflowState.lastRun,
      context: workflowState.context
    };
  } catch (err) {
    workflowState.status = 'failed';
    await loggerAgent.log('WorkflowEngine', { title: 'Engine Failure' }, 'error', err.message, {
      currentStep: workflowState.currentStep
    });
    throw err;
  }
}

async function getLogs() {
  return loggerStore.readLogs();
}

function getState() {
  return {
    status: workflowState.status,
    lastRun: workflowState.lastRun,
    currentStep: workflowState.currentStep
  };
}

module.exports = {
  startWorkflow,
  getState,
  getLogs
};
