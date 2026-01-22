import { Router } from 'express';
import { WorkflowController } from '../controllers/workflowController';
import { TriggerController } from '../controllers/triggerController';

const router = Router();
const workflowController = new WorkflowController();
const triggerController = new TriggerController();

// Workflow routes
router.get('/workflows', (req, res) => workflowController.getAll(req, res));
router.get('/workflows/:id', (req, res) => workflowController.getOne(req, res));
router.post('/workflows', (req, res) => workflowController.create(req, res));
router.put('/workflows/:id', (req, res) => workflowController.update(req, res));
router.delete('/workflows/:id', (req, res) => workflowController.delete(req, res));

// Trigger routes
router.post('/trigger/:path', (req, res) => triggerController.trigger(req, res));



export default router;