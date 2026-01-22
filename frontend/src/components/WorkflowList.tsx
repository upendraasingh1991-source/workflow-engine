import React from 'react';
import { Workflow } from '../services/api';

interface Props {
  workflows: Workflow[];
  onCreate: () => void;
  onEdit: (workflow: Workflow) => void;
  onDelete: (id: string) => void;
}

const WorkflowList: React.FC<Props> = ({ workflows, onCreate, onEdit, onDelete }) => {
  const TRIGGER_BASE = 'http://localhost:3001/t';

  return (
    <div>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '20px'
      }}>
        <h2 style={{ margin: 0 }}>Workflows</h2>
        <button
          onClick={onCreate}
          style={{
            background: '#52c41a',
            color: 'white',
            padding: '10px 20px',
            borderRadius: '4px',
            fontSize: '14px',
            fontWeight: 500
          }}
        >
          + Create Workflow
        </button>
      </div>

      {workflows.length === 0 ? (
        <div style={{
          background: 'white',
          padding: '60px',
          borderRadius: '8px',
          textAlign: 'center',
          color: '#999'
        }}>
          No workflows yet. Create your first workflow!
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '16px' }}>
          {workflows.map(workflow => (
            <div
              key={workflow.id}
              style={{
                background: 'white',
                padding: '20px',
                borderRadius: '8px',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                    <h3 style={{ margin: 0 }}>{workflow.name}</h3>
                    <span style={{
                      background: workflow.enabled ? '#52c41a' : '#d9d9d9',
                      color: 'white',
                      padding: '2px 8px',
                      borderRadius: '12px',
                      fontSize: '12px'
                    }}>
                      {workflow.enabled ? 'Enabled' : 'Disabled'}
                    </span>
                  </div>
                  
                  <div style={{ fontSize: '13px', color: '#666', marginBottom: '8px' }}>
                    <strong>Trigger URL:</strong>{' '}
                    <code style={{ 
                      background: '#f5f5f5', 
                      padding: '2px 6px', 
                      borderRadius: '3px',
                      fontSize: '12px'
                    }}>
                      {TRIGGER_BASE}{workflow.trigger.path}
                    </code>
                  </div>
                  
                  <div style={{ fontSize: '13px', color: '#666' }}>
                    <strong>Steps:</strong> {workflow.steps.length}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => onEdit(workflow)}
                    style={{
                      background: '#1890ff',
                      color: 'white',
                      padding: '6px 16px',
                      borderRadius: '4px',
                      fontSize: '13px'
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(workflow.id)}
                    style={{
                      background: '#ff4d4f',
                      color: 'white',
                      padding: '6px 16px',
                      borderRadius: '4px',
                      fontSize: '13px'
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WorkflowList;