import { BaseRepository } from './base.repository.js';
import { type Project, type CreateProjectDTO, projectColumns, tableName, primaryKey } from '../models/project.model.js';


export class ProjectRepository extends BaseRepository<typeof primaryKey, Project, CreateProjectDTO> {
  constructor() {
    super(tableName, primaryKey, projectColumns);
  }
}
