import { BaseRepository } from '../repositories/base.repository.js';

export class BaseService<PK extends string, T extends Record<PK, number>, CreateDTO extends object> {
  constructor(protected repository: BaseRepository<PK, T, CreateDTO>) { }

  async getAll(): Promise<T[]> {
    return await this.repository.findAll();
  }

  async getBy<K extends keyof T>(field: K, value: T[K]): Promise<T> {
    if (value === undefined || value === null || String(value).trim() === '') {
      throw new Error(`Field cannot be empty`);
    }

    const record = await this.repository.findOneBy(field, value);

    if (!record) {
      throw new Error(`Record not found with ${String(field)}: ${value}`);
    }

    return record;
  }

  async create(data: CreateDTO): Promise<T> {
    return await this.repository.create(data);
  }

  async delete(id: T[PK]): Promise<void> {
    const exists = await this.repository.findOneBy(this.repository.primaryKeyName, id);

    if (!exists) {
      throw new Error('Record not found');
    }

    await this.repository.delete(id);
  }
}
