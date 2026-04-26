import { BaseRepository } from './base.repository.js';
import { type Task, type CreateTaskDTO, taskColumns, tableName, primaryKey } from '../models/task.model.js';

export class TaskRepository extends BaseRepository<typeof primaryKey, Task, CreateTaskDTO> {
  constructor() {
    super(tableName, primaryKey, taskColumns);
  }
}
