import { Router } from 'express';
import { ProjectController } from '../controllers/project.controller.js';

const router = Router();
const projectController = new ProjectController();

router.get('/projects/:id', projectController.getProjectById);
router.post('/projects', projectController.createProject);

export default router;
