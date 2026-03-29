# FlowMind AI – Autonomous Multi-Agent Workflow System

## Problem Statement
Enterprise teams struggle to orchestrate complex workflows that require data gathering, decision making, and execution while maintaining visibility and self-healing behavior across distributed systems.

## Solution
FlowMind AI simulates an autonomous workflow platform where lightweight agents plan, research, decide, act, verify, log, and recover from failures. Each agent specializes in a responsibility, enabling the prototype to demonstrate coordination, auditability, and resilience.

## Architecture
- **Frontend (React dashboard)** – Accepts workflow requests, visualizes step states, and displays logs and final outputs.
- **Backend (Express)** – Exposes workflow APIs, orchestrates the workflow engine, and serves log/history endpoints.
- **Workflow Engine** – Drives the task queue, invoking agents sequentially and storing state in-memory for the session.
- **Agent Modules** – Independent Node.js modules implement Planner, Research, Decision, Action, Verification, Logger, and Monitor behaviors.
- **Logging Store** – JSON-backed audit trail located under `logs/` that records every decision, action, and retry.
- **Speech Service** – Simulated speech-to-text conversion of uploaded meeting audio or plain-text notes so agents run with real-world transcripts.

## Multi-Agent Design
1. **Planner Agent** – Converts the task into an industry-standard plan (discovery, research, delivery) tailored to the requested deliverables.
2. **Research/Data Agent** – Simulates data and context for each step.
3. **Decision Agent** – Selects the next move based on step attributes and data.
4. **Action Agent** – Executes the chosen subtask, integrating with Gemini/OpenAI-style prompts and crafting plan-aware emails that cc the relevant owners.
5. **Verification Agent** – Validates action outputs before marking a step complete.
6. **Logger Agent** – Persists a timestamped audit trail for every stage.
7. **Monitor Agent** – Detects verification failures, logs retries, and triggers self-healing loops.

## Workflow Example
1. User submits “Generate a project summary from input text and create an email report.”
2. Planner Agent decomposes it into summarize/outline/write steps.
3. Research Agent simulates sources and collates data.
4. Decision Agent sets the tone and output format.
5. Action Agent composes a summary and email draft.
6. Verification Agent confirms the summary meets expectations; Monitor Agent retries if not.
7. Logs capture each stage; the dashboard surfaces steps and final output.

## Tech Stack
- Node.js, Express, body-parser, cors
- React + Vite for the dashboard
- JSON-based logging for fast prototyping (MongoDB can replace it later)
- Gemini/OpenAI API hooks (simulated) for text generation
- Speech-to-text (simulated) service that seeds workflows from meeting audio
- Agents written as modular Node.js services

## Business Impact
FlowMind AI reduces coordination overhead, provides transparent audit trails, and enables autonomous self-healing workflows that align AI strengths (planning, research, action) with human oversight requirements.

## Future Improvements
1. Replace JSON logs with MongoDB for persistence and querying.
2. Hook the Action Agent into a real Gemini/OpenAI endpoint with streaming audit logs.
3. Extend Monitor Agent to use circuit-breaker logic and cross-step dependencies.
4. Add authentication and role-based dashboards agnostic to enterprise policies.
