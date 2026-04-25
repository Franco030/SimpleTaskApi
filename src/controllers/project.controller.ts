import type { Request, Response } from 'express';
import { ProjectService } from '../services/project.service.js';
import { ProjectSchema } from '../models/project.model.js';
import { z } from 'zod';

const projectService = new ProjectService();

export class ProjectController {
  async getProjectById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id as string, 10);

      if (isNaN(id)) {
        res.status(400).json({ message: 'ID is not a number' });
        return;
      }

      const project = await projectService.getProjectBy('project_id', id);

      res.status(200).json(project);
    } catch (error: any) {
      if (error.message.includes('was not found')) {
        res.status(404).json({ message: error.message });
      } else {
        res.status(500).json({ message: 'Server internal error' });
      }
    }
  }

  async createProject(req: Request, res: Response): Promise<void> {
    try {
      const CreatedProjectSchema = ProjectSchema.omit({ project_id: true });
      const projectData = CreatedProjectSchema.parse(req.body);
      const newProject = await projectService.createProject(projectData);

      res.status(201).json({
        message: "Project successfully created",
        data: newProject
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
