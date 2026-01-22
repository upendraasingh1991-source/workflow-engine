import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { api } from '../services/api';

interface Props {
  onSave: () => void;
  onCancel: () => void;
}

const defaultSteps = `[
  {
    "type": "filter",
    "conditions": [
      { "path": "type", "op": "eq", "value": "lock.unlock" },
      { "path": "success", "op": "eq", "value": false }
    ]
  },
  {
    "type": "transform",
    "ops": [
      { "op": "default", "path": "actor_name", "value": "Unknown" },
      { "op": "template", "to": "title", "template": "Event {{type}} by {{actor_name}}" }
    ]
  },
  {
    "type": "http_request",
    "method": "POST",
    "url": "https://hooks.slack.com/services/YOUR/WEBHOOK/URL",
    "headers": { "Content-Type": "application/json" },
    "body": {
      "mode": "custom",
      "value": { "text": "{{title}}" }
    },
    "timeoutMs": 2000,
    "retries": 3
  }
]`;

const WorkflowForm: React.FC<Props> = ({ onSave, onCancel }) => {
  const [name, setName] = useState('');
  const [enabled, setEnabled] = useState(true);
  const [stepsJson, setStepsJson] = useState(defaultSteps);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Workflow name is required');
      return;
    }

    let steps;
    try {
      steps = JSON.parse(stepsJson);
      if (!Array.isArray(steps)) {
        throw new Error('Steps must be an array');
      }
    } catch (err: any) {
      setError('Invalid JSON: ' + err.message);
      return;
    }

    setLoading(true);
    try {
      await api.createWorkflow({ name, enabled, steps });
      onSave();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to create workflow');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: 'white', padding: '24px', borderRadius: '8px' }}>
      <h2 style={{ marginTop: 0 }}>Create New Workflow</h2>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>
            Workflow Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter workflow name"
            style={{
              width: '100%',
              padding: '8px 12px',
              border: '1px solid #d9d9d9',
              borderRadius: '4px',
              fontSize: '14px'
            }}
          />
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={enabled}
              onChange={(e) => setEnabled(e.target.checked)}
            />
            <span>Enabled</span>
          </label>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>
            Workflow Steps (JSON)
          </label>
          <div style={{ border: '1px solid #d9d9d9', borderRadius: '4px', overflow: 'hidden' }}>
            <Editor
              height="400px"
              defaultLanguage="json"
              value={stepsJson}
              onChange={(value) => setStepsJson(value || '')}
              theme="vs-dark"
              options={{
                minimap: { enabled: false },
                fontSize: 13,
                lineNumbers: 'on',
                scrollBeyondLastLine: false
              }}
            />
          </div>
        </div>

        {error && (
          <div style={{
            background: '#fff2f0',
            border: '1px solid #ffccc7',
            color: '#ff4d4f',
            padding: '12px',
            borderRadius: '4px',
            marginBottom: '16px'
          }}>
            {error}
          </div>
        )}

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
          <button
            type="button"
            onClick={onCancel}
            style={{
              padding: '10px 20px',
              background: 'white',
              border: '1px solid #d9d9d9',
              borderRadius: '4px',
              fontSize: '14px',
              cursor: 'pointer'
            }}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: '10px 20px',
              background: '#1890ff',
              color: 'white',
              borderRadius: '4px',
              fontSize: '14px',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.6 : 1
            }}
          >
            {loading ? 'Creating...' : 'Create Workflow'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default WorkflowForm;