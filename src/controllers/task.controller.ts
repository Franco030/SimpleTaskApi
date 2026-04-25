import { BaseController } from "./base.controller.js";
import { TaskService } from '../services/task.service.js';
import { type Task, type CreateTaskDTO, CreateTaskSchema, primaryKey } from '../models/task.model.js';

export class TaskController extends BaseController<typeof primaryKey, Task, CreateTaskDTO> {
  constructor() {
    super(new TaskService(), CreateTaskSchema, primaryKey);
  }
}
