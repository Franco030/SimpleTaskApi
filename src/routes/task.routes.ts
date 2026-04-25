import { Router } from 'express';
import { TaskController } from '../controllers/task.controller.js';

const router = Router();
const taskController = new TaskController();

router.get('/tasks/:id', taskController.getTaskById);
router.post('/tasks', taskController.createTask);

export default router;
