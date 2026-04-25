import { TaskRepository } from '../repositories/task.repository.js'
import type { Task } from '../models/task.model.js';

export class TaskService {
  private taskRepository: TaskRepository;

  constructor() {
    this.taskRepository = new TaskRepository;
  }

  async getTaskBy<K extends keyof Task>(field: K, value: Task[K]): Promise<Task> {
    if (value === undefined || value === null || value === '') {
      throw new Error(`Field cannot be empty`);
    }

    const task = await this.taskRepository.findTask(field, value);

    if (!task) {
      throw new Error(`User was not found with ${String(field)}: ${value}`);
    }

    return task;
  }

  async createTask(taskData: Omit<Task, 'id' | 'issue_date' | 'closed'>): Promise<Task> {
    const newTask = await this.taskRepository.create(taskData);

    return newTask;
  }
}
