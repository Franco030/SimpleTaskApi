import { poolPromise } from '../config/db.js';
import type { Task } from '../models/task.model.js';
import { taskColumns } from '../models/task.model.js';

export class TaskRepository {
  async findTasks<K extends keyof Task>(field: K, value: Task[K]): Promise<Task[]> {
    const pool = await poolPromise;

    if (!taskColumns.includes(field)) {
      throw new Error(`The field ${String(field)} is not valid`)
    }

    const selectFields = taskColumns.join(', ');
    const query = `SELECT ${selectFields} FROM Tasks WHERE ${String(field)} = @value`;

    const result = await pool.request()
      .input('value', value)
      .query(query);

    return result.recordset as Task[];
  }

  async findTask<K extends keyof Task>(field: K, value: Task[K]): Promise<Task | null> {
    const results = await this.findTasks(field, value);
    return results.length > 0 ? results[0] as Task : null;
  }

  async create(taskData: Omit<Task, 'id' | 'issue_date' | 'closed'>): Promise<Task> {
    const pool = await poolPromise;

    const query = `
      INSERT INTO Tasks (description, due_date)
      OUTPUT INSERTED.id, INSERTED.description, INSERTED.due_date, INSERTED.issue_date, INSERTED.closed
      VALUES (@description, @due_date)
    `;

    const result = await pool.request()
      .input('description', taskData.description)
      .input('due_date', taskData.due_date)
      .query(query);

    return result.recordset[0] as Task;
  }
}
