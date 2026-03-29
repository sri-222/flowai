# FlowMind AI Architecture

## Core Layers
1. **Client Layer (React Dashboard)** – Users submit workflow descriptions, upload meeting audio, and monitor progress via live request/response cycles with the backend.
2. **Orchestration Layer (Express + Workflow Engine)** – Receives workflow initiation requests, routes audio uploads to the speech service, triggers the workflow engine, and serves historical logs as JSON.
3. **Agent Services** – Independent modules invoked by the workflow engine. Each agent is responsible for an atomic capability (planning, data, decision, action, verification, logging, and monitoring).
4. **Logging Store** – Simple JSON file under `logs/workflow.log.json` that preserves every agent event, which the dashboard consumes through the API.
5. **Speech Service** – Simulates speech-to-text conversion for uploaded meeting audio, providing transcripts that seed the workflow context.

## Flow Outline
- **User Input** – Posted to `POST /api/workflow/start` with a human-level description.
- **Audio Capture** – Meeting audio uploads hit `POST /api/workflow/upload`, the speech service simulates transcription (or uses manually provided text) and the transcript is plumbed into the workflow context.
- **Planner Agent** – Converts the intent into a discovery/research/delivery plan tailored to the deliverables detected in the task.
- **Task Queue** – The engine iterates the plan and sequences data collection, decision-making, actioning, and verification.
- **Monitor Agent** – Wrapped around the verification step; it retries the action if validation fails, up to a configurable retry limit.
- **Logger Agent** – Captures timestamps, actors, payloads, and status after each stage to maintain an audit trail.
- **Frontend Dashboard** – Refreshes logs and status via `/api/workflow/logs` and `/api/workflow/status` while displaying the final output and the meeting transcript for the user.

## Data Contracts
* `POST /api/workflow/start` ? { task: string, transcript?: string, context?: object }
* `POST /api/workflow/upload` ? multipart/form-data with `audio`, optional `transcript`, optional `task`
* `GET /api/workflow/status` ? { status, lastRun, currentStep }
* `GET /api/workflow/logs` ? Array of log entries with { timestamp, agent, step, status, message, details }

## Extensibility Points
- Swap the JSON log store for MongoDB or another document store without changing agent contracts.
- Inject a real Gemini/OpenAI API helper into `actionAgent` and adapt the `generateAiContent` stub to use streaming responses.
- Connect the dashboard to push notifications or websockets for real-time log updates.
