import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';
import Workflow from '../models/Workflow';
import WorkflowRun from '../models/WorkflowRun';

// Helper: Get nested value
const getValue = (obj: any, path: string): any => {
  return path.split('.').reduce((curr, key) => curr?.[key], obj);
};

// Helper: Set nested value
const setValue = (obj: any, path: string, value: any): void => {
  const keys = path.split('.');
  const lastKey = keys.pop()!;
  const target = keys.reduce((curr, key) => {
    if (!curr[key]) curr[key] = {};
    return curr[key];
  }, obj);
  target[lastKey] = value;
};

// Helper: Replace {{variable}} templates
const replaceTemplate = (template: string, context: any): string => {
  return template.replace(/\{\{(.*?)\}\}/g, (_, key) => {
    const value = getValue(context, key.trim());
    return value != null ? String(value) : '';
  });
};

// Process filter step
const processFilter = (step: any, context: any): boolean => {
  return step.conditions.every((cond: any) => {
    const value = getValue(context, cond.path);
    if (cond.op === 'eq') return value === cond.value;
    if (cond.op === 'neq') return value !== cond.value;
    return false;
  });
};

// Process transform step
const processTransform = (step: any, context: any): any => {
  let ctx = { ...context };

  for (const op of step.ops) {
    if (op.op === 'default') {
      const current = getValue(ctx, op.path);
      if (current == null || current === '') {
        setValue(ctx, op.path, op.value);
      }
    } else if (op.op === 'template') {
      const rendered = replaceTemplate(op.template, ctx);
      setValue(ctx, op.to, rendered);
    } else if (op.op === 'pick') {
      const picked: any = {};
      op.paths.forEach((path: string) => {
        const value = getValue(ctx, path);
        if (value !== undefined) setValue(picked, path, value);
      });
      ctx = picked;
    }
  }

  return ctx;
};

// Process HTTP request step
const processHttpRequest = async (step: any, context: any): Promise<void> => {
  // Prepare body
  let body = step.body.mode === 'ctx' 
    ? context 
    : JSON.parse(replaceTemplate(JSON.stringify(step.body.value), context));

  // Prepare headers
  const headers: any = {};
  if (step.headers) {
    Object.keys(step.headers).forEach(key => {
      headers[key] = replaceTemplate(step.headers[key], context);
    });
  }

  // Retry logic
  let lastError;
  for (let attempt = 0; attempt <= (step.retries || 0); attempt++) {
    try {
      await axios({
        method: step.method,
        url: step.url,
        headers,
        data: body,
        timeout: step.timeoutMs || 5000
      });
      return; // Success
    } catch (err: any) {
      lastError = err;
      if (attempt < (step.retries || 0)) {
        await new Promise(r => setTimeout(r, Math.pow(2, attempt) * 1000));
      }
    }
  }

  if (lastError) throw lastError;
};

// Main execution function
export const executeWorkflow = async (workflow: Workflow, triggerData: any) => {
  const runId = uuidv4();
  const startedAt = new Date();
  let context = { ...triggerData, workflow_id: workflow.id };
  let status: 'success' | 'failed' | 'skipped' = 'success';
  let errorMessage: string | undefined;

  try {
    for (const step of workflow.steps) {
      if (step.type === 'filter') {
        if (!processFilter(step, context)) {
          status = 'skipped';
          break;
        }
      } else if (step.type === 'transform') {
        context = processTransform(step, context);
      } else if (step.type === 'http_request') {
        await processHttpRequest(step, context);
      }
    }
  } catch (error: any) {
    status = 'failed';
    errorMessage = error.message;
  }

  // Save run to database
  await WorkflowRun.create({
    id: runId,
    workflowId: workflow.id,
    status,
    error: errorMessage,
    context,
    startedAt,
    completedAt: new Date()
  });

  return {
    runId,
    status,
    message: 
      status === 'success' ? 'Workflow executed successfully' :
      status === 'skipped' ? 'Workflow skipped by filter' :
      'Workflow execution failed',
    error: errorMessage
  };
};