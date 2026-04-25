import { BaseRepository } from './base.repository.js';
import { type Project, type CreateProjectDTO, projectColumns, tableName } from '../models/project.model.js';


export class ProjectRepository extends BaseRepository<Project, CreateProjectDTO> {
  constructor() {
    super(tableName, projectColumns);
  }
}
