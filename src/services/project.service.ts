import { BaseService } from "./base.service.js";
import { ProjectRepository } from "../repositories/project.repository.js";
import type { Project, CreateProjectDTO } from "../models/project.model.js"


export class ProjectService extends BaseService<Project, CreateProjectDTO> {
  constructor() {
    super(new ProjectRepository());
  }
}
