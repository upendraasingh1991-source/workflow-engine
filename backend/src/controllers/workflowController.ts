import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import Workflow from '../models/Workflow';
import WorkflowRun from '../models/WorkflowRun';
import { validateWorkflow } from '../utils/validation';

export class WorkflowController {
  
  // GET /api/workflows
  async getAll(req: Request, res: Response) {
    try {
      const workflows = await Workflow.findAll({ 
        order: [['createdAt', 'DESC']] 
      });
      res.json(workflows);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  // GET /api/workflows/:id
  async getOne(req: any, res: Response) {
    try {
      const workflow = await Workflow.findByPk(req.params.id);
      
      if (!workflow) {
        return res.status(404).json({ error: 'Workflow not found' });
      }

      const runs = await WorkflowRun.findAll({
        where: { workflowId: req.params.id },
        order: [['startedAt', 'DESC']],
        limit: 10
      });

      res.json({ ...workflow.toJSON(), recentRuns: runs });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  // POST /api/workflows
  async create(req: Request, res: Response) {
    try {
      const validation = validateWorkflow(req.body);
      if (!validation.valid) {
        return res.status(400).json({ error: validation.error });
      }

      const workflow = await Workflow.create({
        id: req.body.id || `wf_${uuidv4().substring(0, 8)}`,
        name: req.body.name,
        enabled: req.body.enabled !== false,
        trigger: {
          type: 'http',
          path: `/${uuidv4().replace(/-/g, '')}`
        },
        steps: req.body.steps || []
      });

      res.status(201).json(workflow);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // PUT /api/workflows/:id
  async update(req: any, res: Response) {
    try {
      const workflow = await Workflow.findByPk(req.params.id);
      
      if (!workflow) {
        return res.status(404).json({ error: 'Workflow not found' });
      }

      const validation = validateWorkflow(req.body);
      if (!validation.valid) {
        return res.status(400).json({ error: validation.error });
      }

      await workflow.update({
        name: req.body.name,
        enabled: req.body.enabled,
        steps: req.body.steps
      });

      res.json(workflow);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // DELETE /api/workflows/:id
  async delete(req: any, res: Response) {
    try {
      const workflow = await Workflow.findByPk(req.params.id);
      
      if (!workflow) {
        return res.status(404).json({ error: 'Workflow not found' });
      }

      await WorkflowRun.destroy({ where: { workflowId: req.params.id } });
      await workflow.destroy();

      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}