import { BaseService } from './base.service.js';
import { TaskRepository } from '../repositories/task.repository.js'
import type { Task, CreateTaskDTO } from '../models/task.model.js';
import { primaryKey } from '../models/task.model.js';


export class TaskService extends BaseService<typeof primaryKey, Task, CreateTaskDTO> {
  constructor() {
    super(new TaskRepository());
  }
}
