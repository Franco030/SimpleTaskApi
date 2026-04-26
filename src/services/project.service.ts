import { BaseService } from "./base.service.js";
import { ProjectRepository } from "../repositories/project.repository.js";
import type { Project, CreateProjectDTO } from "../models/project.model.js"
import { primaryKey } from "../models/project.model.js";


export class ProjectService extends BaseService<typeof primaryKey, Project, CreateProjectDTO> {
  constructor() {
    super(new ProjectRepository());
  }
}
