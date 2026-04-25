import { BaseRepository } from './base.repository.js';
import { type Task, type CreateTaskDTO, taskColumns, tableName } from '../models/task.model.js';

export class TaskRepository extends BaseRepository<Task, CreateTaskDTO> {
  constructor() {
    super(tableName, taskColumns);
  }
}
