import React, { useState, useEffect } from 'react';
import WorkflowList from './components/WorkflowList';
import WorkflowForm from './components/WorkflowForm';
import WorkflowEditor from './components/WorkflowEditor';
import { api, Workflow } from './services/api';

function App() {
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [view, setView] = useState<'list' | 'create' | 'edit'>('list');
  const [selectedWorkflow, setSelectedWorkflow] = useState<Workflow | null>(null);

  const loadWorkflows = async () => {
    try {
      const response = await api.getWorkflows();
      setWorkflows(response.data);
    } catch (error) {
      console.error('Failed to load workflows:', error);
    }
  };

  useEffect(() => {
    loadWorkflows();
  }, []);

  const handleCreate = () => {
    setSelectedWorkflow(null);
    setView('create');
  };

  const handleEdit = (workflow: Workflow) => {
    setSelectedWorkflow(workflow);
    setView('edit');
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this workflow?')) return;
    try {
      await api.deleteWorkflow(id);
      loadWorkflows();
    } catch (error) {
      alert('Failed to delete workflow');
    }
  };

  const handleSave = async () => {
    await loadWorkflows();
    setView('list');
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f0f2f5' }}>
      <div style={{ 
        background: '#1890ff', 
        color: 'white', 
        padding: '20px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{ margin: 0, fontSize: '24px' }}>⚡ Workflow Engine</h1>
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '30px auto', padding: '0 20px' }}>
        {view === 'list' && (
          <WorkflowList
            workflows={workflows}
            onCreate={handleCreate}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
        
        {view === 'create' && (
          <WorkflowForm onSave={handleSave} onCancel={() => setView('list')} />
        )}
        
        {view === 'edit' && selectedWorkflow && (
          <WorkflowEditor
            workflow={selectedWorkflow}
            onSave={handleSave}
            onCancel={() => setView('list')}
          />
        )}
      </div>
    </div>
  );
}

export default App;