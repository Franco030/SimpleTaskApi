import { Router } from 'express';
import { TaskController } from '../controllers/task.controller.js';

const router = Router();
const taskController = new TaskController();

router.get('/tasks/:id', taskController.getById);
router.delete('/tasks/:id', taskController.delete);

router.get('/tasks', taskController.getAll);
router.post('/tasks', taskController.create);

export default router;
