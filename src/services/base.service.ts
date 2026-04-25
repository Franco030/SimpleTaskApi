import { BaseRepository } from '../repositories/base.repository.js';

export class BaseService<T, CreateDTO extends object> {
  constructor(protected repository: BaseRepository<T, CreateDTO>) { }

  async getBy<K extends keyof T>(field: K, value: T[K]): Promise<T> {
    if (value === undefined || value === null || value === '') {
      throw new Error(`Field cannot be empty`);
    }

    const record = await this.repository.findOneBy(field, value);

    if (!record) {
      throw new Error(`Record was not found with ${String(field)}: ${value}`);
    }

    return record;
  }

  async create(data: CreateDTO): Promise<T> {
    return await this.repository.create(data);
  }
}
