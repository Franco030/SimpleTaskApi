import { BaseController } from "./base.controller.js";
import { ProjectService } from "../services/project.service.js";
import { type Project, type CreateProjectDTO, CreateProjectSchema, primaryKey } from "../models/project.model.js";

export class ProjectController extends BaseController<typeof primaryKey, Project, CreateProjectDTO> {
  constructor() {
    super(new ProjectService(), CreateProjectSchema, primaryKey);
  }
}
