import { Router } from 'express';
import { ProjectController } from '../controllers/project.controller.js';

const router = Router();
const projectController = new ProjectController();

router.get('/projects/:id', projectController.getById);
router.post('/projects', projectController.create);
router.post('/projects/:id', projectController.delete);

export default router;
