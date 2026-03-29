const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const multer = require('multer');
const workflowEngine = require('../workflow/engine');
const speechService = require('../workflow/speechService');

const app = express();
const PORT = process.env.PORT || 4000;
const upload = multer({ storage: multer.memoryStorage() });

app.use(cors());
app.use(bodyParser.json());

app.post('/api/workflow/start', async (req, res) => {
  const { task, context = {}, transcript } = req.body;
  if (!task) {
    return res.status(400).json({ message: 'Task description is required.' });
  }

  const payloadContext = { ...context };
  if (transcript) {
    payloadContext.transcript = transcript;
  }

  try {
    const result = await workflowEngine.startWorkflow(task, payloadContext);
    return res.json({ success: true, ...result });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

app.post('/api/workflow/upload', upload.single('audio'), async (req, res) => {
  const transcriptInput = req.body.transcript?.trim();
  const simulatedTranscript = speechService.simulateSpeechToText({
    filename: req.file?.originalname,
    fallback: transcriptInput
  });
  const workflowTask = req.body.task?.trim() || `Process this meeting transcript: ${simulatedTranscript}`;

  try {
    const result = await workflowEngine.startWorkflow(workflowTask, { transcript: simulatedTranscript });
    return res.json({ success: true, transcript: simulatedTranscript, ...result });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

app.get('/api/workflow/logs', async (req, res) => {
  const logs = await workflowEngine.getLogs();
  res.json(logs);
});

app.get('/api/workflow/status', (req, res) => {
  res.json(workflowEngine.getState());
});

app.listen(PORT, () => {
  console.log(`FlowMind backend listening on port ${PORT}`);
});
