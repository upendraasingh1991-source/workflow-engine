import axios from 'axios';

const API_BASE = 'http://localhost:3001/api/v1';

export interface Workflow {
  id: string;
  name: string;
  enabled: boolean;
  trigger: { type: string; path: string };
  steps: any[];
  createdAt?: string;
  updatedAt?: string;
}

export const api = {
  getWorkflows: () => axios.get<Workflow[]>(`${API_BASE}/workflows`),
  
  getWorkflow: (id: string) => axios.get(`${API_BASE}/workflows/${id}`),
  
  createWorkflow: (data: Partial<Workflow>) => 
    axios.post<Workflow>(`${API_BASE}/workflows`, data),
  
  updateWorkflow: (id: string, data: Partial<Workflow>) =>
    axios.put<Workflow>(`${API_BASE}/workflows/${id}`, data),
  
  deleteWorkflow: (id: string) =>
    axios.delete(`${API_BASE}/workflows/${id}`)
};