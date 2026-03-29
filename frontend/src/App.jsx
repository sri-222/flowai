import { useEffect, useMemo, useState } from 'react';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

function App() {
  const [task, setTask] = useState(
    'Generate a project summary from input text and create an email report.'
  );
  const [plan, setPlan] = useState([]);
  const [outputs, setOutputs] = useState([]);
  const [logs, setLogs] = useState([]);
  const [status, setStatus] = useState({ status: 'idle', lastRun: null, currentStep: 'none' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [audioFile, setAudioFile] = useState(null);
  const [manualTranscript, setManualTranscript] = useState('');
  const [transcription, setTranscription] = useState('');
  const [audioMessage, setAudioMessage] = useState('');
  const [uploading, setUploading] = useState(false);
  const [mailFrom, setMailFrom] = useState('flowmind@flowmind.ai');
  const [mailTo, setMailTo] = useState('');
  const [sendStatus, setSendStatus] = useState('');

  const latestOutput = useMemo(() => outputs[outputs.length - 1], [outputs]);

  useEffect(() => {
    refreshStatus();
    refreshLogs();
  }, []);

  useEffect(() => {
    if (latestOutput?.email) {
      setMailTo(latestOutput.email.recipients.join(', '));
      setSendStatus('');
    }
  }, [latestOutput]);

  async function refreshStatus() {
    try {
      const res = await fetch(`${API_BASE}/api/workflow/status`);
      const payload = await res.json();
      setStatus(payload);
    } catch (err) {
      console.error(err);
    }
  }

  async function refreshLogs() {
    try {
      const res = await fetch(`${API_BASE}/api/workflow/logs`);
      const payload = await res.json();
      setLogs(payload.reverse());
    } catch (err) {
      console.error(err);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch(`${API_BASE}/api/workflow/start`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ task, transcript: transcription })
      });

      const payload = await response.json();

      if (!response.ok) {
        setMessage(payload.message || 'Workflow failed to start.');
        return;
      }

      setPlan(payload.plan || []);
      setOutputs(payload.outputs || []);
      setStatus({ status: payload.status, lastRun: payload.lastRun, currentStep: 'done' });
      setMessage('Workflow completed. Check the summary below.');
      setTranscription(payload.context?.transcript || payload.transcript || '');
      await refreshLogs();
    } catch (err) {
      console.error(err);
      setMessage('Unable to reach the backend.');
    } finally {
      setLoading(false);
    }
  }

  async function handleAudioWorkflow(event) {
    event.preventDefault();
    if (!audioFile && !manualTranscript.trim()) {
      setAudioMessage('Attach an audio file or paste a transcript to process.');
      return;
    }

    setUploading(true);
    setAudioMessage('');

    try {
      const formData = new FormData();
      if (audioFile) {
        formData.append('audio', audioFile);
      }
      if (manualTranscript.trim()) {
        formData.append('transcript', manualTranscript.trim());
      }
      formData.append('task', task);

      const response = await fetch(`${API_BASE}/api/workflow/upload`, {
        method: 'POST',
        body: formData
      });

      const payload = await response.json();

      if (!response.ok) {
        setAudioMessage(payload.message || 'Speech workflow failed.');
        return;
      }

      setPlan(payload.plan || []);
      setOutputs(payload.outputs || []);
      setStatus({ status: payload.status, lastRun: payload.lastRun, currentStep: 'done' });
      setMessage('Workflow completed from the uploaded meeting audio.');
      setTranscription(payload.transcript || payload.context?.transcript || manualTranscript);
      await refreshLogs();
    } catch (err) {
      console.error(err);
      setAudioMessage('Unable to process the audio upload.');
    } finally {
      setUploading(false);
    }
  }

  function handleAudioChange(event) {
    const file = event.target.files?.[0] || null;
    setAudioFile(file);
  }

  return (
    <div className="app-shell">
      <header>
        <h1>FlowMind AI</h1>
        <p>Autonomous multi-agent workflow orchestration.</p>
      </header>

      <section className="panel audio-panel">
        <h2>Upload Meeting Audio</h2>
        <form onSubmit={handleAudioWorkflow}>
          <label htmlFor="audio">Meeting audio (MP3/WAV)</label>
          <input id="audio" type="file" accept="audio/*" onChange={handleAudioChange} />
          <label htmlFor="manualTranscript">Transcript override (optional)</label>
          <textarea
            id="manualTranscript"
            value={manualTranscript}
            onChange={(e) => setManualTranscript(e.target.value)}
            rows={3}
            placeholder="Paste transcript if speech-to-text should be overridden"
          />
          <button type="submit" disabled={uploading || loading}>
            {uploading ? 'Processing audio...' : 'Upload & Run Workflow'}
          </button>
        </form>
        {audioMessage && <p className="status-message">{audioMessage}</p>}
        {transcription && (
          <div className="transcript-block">
            <h3>Transcript</h3>
            <p>{transcription}</p>
          </div>
        )}
      </section>

      <section className="grid">
        <article className="panel">
          <h2>Start a Workflow</h2>
          <form onSubmit={handleSubmit}>
            <label htmlFor="task">Task</label>
            <textarea id="task" value={task} onChange={(e) => setTask(e.target.value)} rows={3} />
            <button type="submit" disabled={loading || uploading}>
              {loading ? 'Running...' : 'Run Workflow'}
            </button>
          </form>
          {message && <p className="status-message">{message}</p>}
        </article>

        <article className="panel status-panel">
          <h2>Workflow Status</h2>
          <p>
            <strong>Status:</strong> {status.status}
          </p>
          <p>
            <strong>Last Run:</strong> {status.lastRun || '�'}
          </p>
          <p>
            <strong>Current Step:</strong> {status.currentStep || '�'}
          </p>
          <button onClick={refreshStatus}>Refresh Status</button>
        </article>
      </section>

      <section className="grid">
        <article className="panel">
          <h2>Plan</h2>
          {plan.length === 0 ? (
            <p>No plan yet. Run a workflow to generate steps.</p>
          ) : (
            <ol>
              {plan.map((step) => (
                <li key={step.id}>
                  <strong>{step.title}</strong>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          )}
        </article>

        <article className="panel">
          <h2>Latest Output</h2>
          {latestOutput ? (
            <>
              <p>
                <strong>{latestOutput.title}</strong>
              </p>
              <p>{latestOutput.output}</p>
              <p className="metadata">
                Velocity: {latestOutput.metadata.velocity} | Confidence: {latestOutput.metadata.confidence}
              </p>
              {latestOutput.email && (
                <div className="email-preview">
                  <h3>Email Draft</h3>
                  <p>
                    <strong>Subject:</strong> {latestOutput.email.subject}
                  </p>
                  <p>
                    <strong>Recipients:</strong> {latestOutput.email.recipients.length > 0 ? latestOutput.email.recipients.join(', ') : 'Team list pending'}
                  </p>
                  <div className="mail-form">
                    <label htmlFor="mailFrom">From</label>
                    <input id="mailFrom" value={mailFrom} onChange={(e) => setMailFrom(e.target.value)} placeholder="sender@example.com" />
                    <label htmlFor="mailTo">To</label>
                    <textarea id="mailTo" rows={2} value={mailTo} onChange={(e) => setMailTo(e.target.value)} placeholder="recipient1@example.com, recipient2@example.com" />
                    <label>Message</label>
                    <pre>{latestOutput.email.body}</pre>
                    <button type="button" onClick={() => {
                      const recipients = mailTo.split(',').map((email) => email.trim()).filter(Boolean);
                      if (!mailFrom || recipients.length === 0) {
                        setSendStatus('Provide both sender and recipient addresses.');
                        return;
                      }
                      setSendStatus(`Email sent from ${mailFrom} to ${recipients.join(', ')} (simulated).`);
                    }}>Send Email</button>
                    {sendStatus && <p className="status-message">{sendStatus}</p>}
                  </div>
                </div>
              )}
            </>
          ) : (
            <p>No outputs yet.</p>
          )}
          <button onClick={refreshLogs}>Refresh Logs</button>
        </article>
      </section>

      <section className="panel">
        <h2>RECORDS</h2>
        {logs.length === 0 ? (
          <p>No logs yet. Start a workflow to populate the trail.</p>
        ) : (
          <ul className="log-list">
            {logs.slice(0, 12).map((entry) => (
              <li key={`${entry.timestamp}-${entry.agent}`}>
                <div className="log-head">
                  <span>{entry.agent}</span>
                  <span>{entry.timestamp}</span>
                </div>
                <p className="log-step">{entry.step}</p>
                <p className="log-status">{entry.status}</p>
                <p className="log-message">{entry.message}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default App;
