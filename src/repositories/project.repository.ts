import { poolPromise } from '../config/db.js';
import type { Project } from '../models/project.model.js';
import { projectColumns } from '../models/project.model.js';

export class ProjectRepository {
  async findProjects<K extends keyof Project>(field: K, value: Project[K]): Promise<Project[]> {
    const pool = await poolPromise;

    if (!projectColumns.includes(field)) {
      throw new Error(`The field ${String(field)} is not valid`)
    }

    const selectFields = projectColumns.join(', ');
    const query = `SELECT ${selectFields} FROM Projects WHERE ${String(field)} = @value`;

    const result = await pool.request()
      .input('value', value)
      .query(query);

    return result.recordset as Project[];
  }

  async findProject<K extends keyof Project>(field: K, value: Project[K]): Promise<Project | null> {
    const results = await this.findProjects(field, value);
    return results.length > 0 ? results[0] as Project : null;
  }

  async create(projectData: Omit<Project, 'project_id'>): Promise<Project> {
    const pool = await poolPromise;

    const query = `
      INSERT INTO Projects (name, description, start_date, finished_date, creator_employee_number)
      OUTPUT INSERTED.project_id, INSERTED.name, INSERTED.description, INSERTED.start_date, INSERTED.finished_date, INSERTED.creator_employee_number
      VALUES (@name, @description, @start_date, @finished_date, @creator_employee_number)
    `;

    const result = await pool.request()
      .input('name', projectData.name)
      .input('description', projectData.description)
      .input('start_date', projectData.start_date)
      .input('finished_date', projectData.finished_date)
      .input('creator_employee_number', projectData.creator_employee_number)
      .query(query);

    return result.recordset[0] as Project;
  }
}
