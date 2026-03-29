# Sample Workflow Simulation

## Meeting Context
- Topic: SmartBottle, a hydration-tracking bottle that connects to a mobile app.
- Actions: Design team finalizes UI, Development begins backend work, Marketing prepares launch campaign for next quarter targeting fitness users.
- Input: Meeting audio file converted to transcript via the speech-to-text simulation (text-only meeting notes are also supported by the upload panel).

## Workflow Steps
1. **Planner Agent** interprets the transcript, detects the requested deliverables, and builds an industry-standard discovery/research/delivery plan for them.
2. **Research/Data Agent** parses the transcript, returning a snippet for each step along with velocity/confidence metrics so subsequent agents get context.
3. **Decision Agent** determines the action type (summary vs. email) and tone (collaborative, analytical, insightful) for the content.
4. **Action Agent** generates the SmartBottle summary and an internal email draft using the simulated Gemini/OpenAI helper.
5. **Verification Agent** ensures keywords such as "SmartBottle", "email report", and "launch plan" are present; Monitor retries if verification fails.
6. **Logger Agent** records every decision, action, and retry so the dashboard can replay the workflow.

## Output
- Summary: “SmartBottle tracks water intake, syncs with the mobile app, and has teams aligned on UI, backend, and marketing work for next-quarter fitness launch.”
- Task List: Outline for design, development, and marketing owners plus timeline check-ins.
- Email Draft: Internal note that captures summary, responsibilities, and the request for blockers, and cc’s the product, PM, and comms owners derived from the plan.
- Logs: Timeline of Planner ? Data ? Decision ? Action ? Verification, including Monitor retries if needed.

This sample shows how FlowMind AI consumes meeting audio (or text-based notes), simulates transcription, and powers a multi-agent autopilot workflow that produces actionable outputs and a clear audit trail.
