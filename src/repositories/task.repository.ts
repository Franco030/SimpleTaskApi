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

  async create(taskData: Omit<Task, 'task_id' | 'closed'>): Promise<Task> {
    const pool = await poolPromise;

    const query = `
      INSERT INTO Tasks (Title, Description, DueDate, IssueDate, UpdateDate, ProjectId, CreatorEmployeeNumber, AssignedToEmployeeNumber)
      OUTPUT INSERTED.TaskId, INSERTED.Title, INSERTED.Description, INSERTED.DueDate, INSERTED.IssueDate, INSERTED.UpdateDate, INSERTED.closed, INSERTED.ProjectId, INSERTED.CreatorEmployeeNumber, INSERTED.AssignedToEmployeeNumber
      VALUES (@title, @decription, @due_date, @issue_date, @update_date, @project_id, @creator_employee_number, @assigned_to_employee_number)
    `;

    const result = await pool.request()
      .input('title', taskData.title)
      .input('description', taskData.description)
      .input('due_date', taskData.due_date)
      .input('issue_date', taskData.issue_date)
      .input('update_date', taskData.update_date)
      .input('project_id', taskData.project_id)
      .input('creator_employee_number', taskData.creator_employee_number)
      .input('assigned_to_employee_number', taskData.assigned_to_employee_number)
      .query(query);

    return result.recordset[0] as Task;
  }
}
