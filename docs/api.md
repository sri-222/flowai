# API Endpoints

## POST /api/workflow/start
- Description: Starts a new FlowMind workflow with the provided task description.
- Payload: `{ "task": "Describe what you need", "transcript": "Optional transcript string", "context": { ... } }`
- Response: `{ "task", "plan", "outputs", "durationMs", "status", "context" }`

## POST /api/workflow/upload
- Description: Accepts an uploaded meeting audio file (or transcript override) and runs the speech-to-text simulation before kicking off the workflow.
- Payload: multipart/form-data with `audio` file, optional text `transcript`, and optional `task` description.
- Response: `{ "success", "transcript", "task", "plan", "outputs", "status" }`

## GET /api/workflow/status
- Description: Returns the active workflow health status, last run timestamp, and current step index.
- Response: `{ "status": "idle|running|completed|failed", "lastRun": "ISO date", "currentStep": "Step name" }`

## GET /api/workflow/logs
- Description: Streams the audit trail for the workflow engine.
- Response: `[ { "timestamp", "agent", "step", "status", "message", "details" }, ... ]`

Expand these with authentication headers or pagination in the next iteration.
