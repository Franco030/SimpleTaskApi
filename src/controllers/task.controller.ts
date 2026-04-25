import type { Request, Response } from 'express';
import { TaskService } from '../services/task.service.js';
import { TaskSchema } from '../models/task.model.js';
import { z } from 'zod';

const taskService = new TaskService();

export class TaskController {
  async getTaskById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id as string, 10);

      if (isNaN(id)) {
        res.status(400).json({ message: 'ID is not a number' });
        return;
      }

      const task = await taskService.getTaskBy('id', id);

      res.status(200).json(task);
    } catch (error: any) {
      if (error.message.includes('was not found')) {
        res.status(404).json({ message: error.message });
      } else {
        res.status(500).json({ message: 'Server internal error' });
      }
    }
  }

  async createTask(req: Request, res: Response): Promise<void> {
    try {
      const CreatedTaskSchema = TaskSchema.omit({ id: true, issue_date: true, closed: true });
      const taskData = CreatedTaskSchema.parse(req.body);
      const newTask = await taskService.createTask(taskData);

      res.status(201).json({
        message: "Task successfully created",
        data: newTask
      })

    } catch (error: any) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          message: 'Entry data is not valid',
          details: error.issues.map(e => ({
            field: e.path.join('.'),
            problem: e.message
          }))
        });
      } else {
        console.error(error);
        res.status(500).json({ message: 'Server internal error' });
      }
    }
  }
}
