import { ProjectRepository } from "../repositories/project.repository.js";
import type { Project } from "../models/project.model.js"

export class ProjectService {
  private projectRepository: ProjectRepository;

  constructor() {
    this.projectRepository = new ProjectRepository;
  }

  async getProjectBy<K extends keyof Project>(field: K, value: Project[K]): Promise<Project> {
    if (value === undefined || value === null || value === '') {
      throw new Error(`Field cannot be empty`);
    }

    const project = await this.projectRepository.findProject(field, value);


    if (!project) {
      throw new Error(`Project was not found with ${String(field)}: ${value}`);
    }

    return project;
  }

  async createProject(projectData: Omit<Project, 'project_id'>): Promise<Project> {
    const newProject = await this.projectRepository.create(projectData);

    return newProject;
  }
}
