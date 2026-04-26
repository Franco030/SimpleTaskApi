import type { Request, Response } from 'express';
import type { BaseService } from '../services/base.service.js';
import { z } from 'zod';

export class BaseController<PK extends string, T extends Record<PK, number>, CreateDTO extends Object> {
  constructor(
    protected service: BaseService<PK, T, CreateDTO>,
    protected createSchema: z.ZodSchema<CreateDTO>,
    protected primaryKeyName: PK
  ) { }

  getAll = async (_: Request, res: Response): Promise<void> => {
    try {
      const records = await this.service.getAll();
      res.status(200).json(records);
    } catch (error: any) {
      res.status(500).json({ message: 'Server internal error' });
    }
  }

  getById = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id as string, 10);

      if (isNaN(id)) {
        res.status(400).json({ message: 'ID is not a number' });
        return;
      }

      const record = await this.service.getBy(this.primaryKeyName as keyof T, id as T[PK]);
      res.status(200).json(record);

    } catch (error: any) {
      if (error.message.includes('not found')) {
        res.status(404).json({ message: error.message });
      } else {
        res.status(500).json({ message: 'Server internal error' });
      }
    }
  };

  create = async (req: Request, res: Response): Promise<void> => {
    try {
      const parsedData = this.createSchema.parse(req.body);
      const newRecord = await this.service.create(parsedData);

      res.status(201).json({
        message: "Successfully created",
        data: newRecord
      });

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
  };

  delete = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id as string, 10);

      if (isNaN(id)) {
        res.status(400).json({ message: 'ID is not a number' });
      }

      await this.service.delete(id as T[PK]);

      res.status(200).json({
        message: 'Successfully deleted'
      });

    } catch (error: any) {
      if (error.message.included('not found')) {
        res.status(404).json({ message: error.message });
      } else {
        res.status(500).json({ message: 'Server internal error' });
      }
    }
  }
}
