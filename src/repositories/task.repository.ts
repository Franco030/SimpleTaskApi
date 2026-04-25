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

  async create(taskData: Omit<Task, 'task_id'>): Promise<Task> {
    const pool = await poolPromise;

    const query = `
      INSERT INTO Tasks (title, description, due_date, issue_date, update_date, closed, project_id, creator_employee_number, assigned_to_employee_number)
      OUTPUT INSERTED.task_id, INSERTED.title, INSERTED.description, INSERTED.due_date, INSERTED.issue_date, INSERTED.update_date, INSERTED.closed, INSERTED.project_id, INSERTED.creator_employee_number, INSERTED.assigned_to_employee_number
      VALUES (@title, @description, @due_date, @issue_date, @update_date, @closed, @project_id, @creator_employee_number, @assigned_to_employee_number)
    `;

    const result = await pool.request()
      .input('title', taskData.title)
      .input('description', taskData.description)
      .input('due_date', taskData.due_date)
      .input('issue_date', taskData.issue_date)
      .input('update_date', taskData.update_date)
      .input('closed', taskData.closed)
      .input('project_id', taskData.project_id)
      .input('creator_employee_number', taskData.creator_employee_number)
      .input('assigned_to_employee_number', taskData.assigned_to_employee_number)
      .query(query);

    return result.recordset[0] as Task;
  }
}
