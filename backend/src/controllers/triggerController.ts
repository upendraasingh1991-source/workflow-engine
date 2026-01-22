import { Request, Response } from 'express';
import Workflow from '../models/Workflow';
import { executeWorkflow } from '../services/executionService';

export class TriggerController {
  
  // POST /t/*
  async trigger(req: Request, res: Response) {
    try {
      const triggerPath = '/' + req.params.path.toString();

      const workflow = await Workflow.findOne({
        where: { trigger: { path: triggerPath } }
      });

      if (!workflow) {
        return res.status(404).json({ error: 'Workflow not found' });
      }

      if (!workflow.enabled) {
        return res.status(403).json({ error: 'Workflow is disabled' });
      }

      const result = await executeWorkflow(workflow, req.body);

      res.json({
        runId: result.runId,
        status: result.status,
        message: result.message,
        error: result.error
      });
    } catch (error: any) {
      res.status(500).json({ 
        status: 'failed', 
        error: error.message 
      });
    }
  }
}