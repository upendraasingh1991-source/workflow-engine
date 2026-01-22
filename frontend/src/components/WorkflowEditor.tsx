import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { api, Workflow } from '../services/api';

interface Props {
  workflow: Workflow;
  onSave: () => void;
  onCancel: () => void;
}

const WorkflowEditor: React.FC<Props> = ({ workflow, onSave, onCancel }) => {
  const [name, setName] = useState(workflow.name);
  const [enabled, setEnabled] = useState(workflow.enabled);
  const [stepsJson, setStepsJson] = useState(JSON.stringify(workflow.steps, null, 2));
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const TRIGGER_BASE = 'http://localhost:3001/t';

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
      await api.updateWorkflow(workflow.id, { name, enabled, steps });
      onSave();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to update workflow');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: 'white', padding: '24px', borderRadius: '8px' }}>
      <h2 style={{ marginTop: 0 }}>Edit Workflow</h2>
      
      <div style={{
        background: '#f0f2f5',
        padding: '12px',
        borderRadius: '4px',
        marginBottom: '20px',
        fontSize: '13px'
      }}>
        <div><strong>Workflow ID:</strong> {workflow.id}</div>
        <div style={{ marginTop: '4px' }}>
          <strong>Trigger URL:</strong>{' '}
          <code style={{ background: 'white', padding: '2px 6px', borderRadius: '3px' }}>
            {TRIGGER_BASE}{workflow.trigger.path}
          </code>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>
            Workflow Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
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
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default WorkflowEditor;