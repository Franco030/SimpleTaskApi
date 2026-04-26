import { Router } from 'express';
import { TaskController } from '../controllers/task.controller.js';

const router = Router();
const taskController = new TaskController();

router.get('/tasks/:id', taskController.getById);
router.post('/tasks', taskController.create);
router.delete('/tasks/:id', taskController.delete);

export default router;
