export const validateWorkflow = (data: any): { valid: boolean; error?: string } => {
  if (!data.name || typeof data.name !== 'string') {
    return { valid: false, error: 'Name is required' };
  }

  if (data.steps && !Array.isArray(data.steps)) {
    return { valid: false, error: 'Steps must be an array' };
  }

  if (data.steps) {
    for (let i = 0; i < data.steps.length; i++) {
      const step = data.steps[i];
      
      if (!step.type) {
        return { valid: false, error: `Step ${i}: type required` };
      }

      const validTypes = ['filter', 'transform', 'http_request'];
      if (!validTypes.includes(step.type)) {
        return { valid: false, error: `Step ${i}: invalid type` };
      }

      if (step.type === 'filter' && !step.conditions) {
        return { valid: false, error: `Step ${i}: filter needs conditions` };
      }

      if (step.type === 'transform' && !step.ops) {
        return { valid: false, error: `Step ${i}: transform needs ops` };
      }

      if (step.type === 'http_request' && (!step.method || !step.url)) {
        return { valid: false, error: `Step ${i}: http_request needs method and url` };
      }
    }
  }

  return { valid: true };
};