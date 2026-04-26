import { poolPromise } from '../config/db.js';

export class BaseRepository<PK extends string, T extends Record<PK, number>, CreateDTO extends object> {
  constructor(
    protected tableName: string,
    public readonly primaryKeyName: PK,
    protected validColumns: string[]
  ) { }

  async findAll(): Promise<T[]> {
    const pool = await poolPromise;

    const query = `SELECT * FROM ${this.tableName}`;

    const result = await pool.request().query(query);

    return result.recordset as T[];
  }

  async findBy<K extends keyof T>(field: K, value: T[K]): Promise<T[]> {
    const pool = await poolPromise;

    if (!this.validColumns.includes(String(field))) {
      throw new Error(`The field ${String(field)} is not valid`);
    }

    const selectFields = this.validColumns.join(', ');
    const query = `SELECT ${selectFields} FROM ${this.tableName} WHERE ${String(field)} = @value`;

    const result = await pool.request()
      .input('value', value)
      .query(query);

    return result.recordset as T[];
  }

  async findOneBy<K extends keyof T>(field: K, value: T[K]): Promise<T | null> {
    const results = await this.findBy(field, value);
    return results.length > 0 ? results[0] as T : null;
  }

  async create(data: CreateDTO): Promise<T> {
    const pool = await poolPromise;

    const keys = Object.keys(data) as Array<keyof CreateDTO>;
    const columns = keys.join(', ');
    const valuesParams = keys.map(k => `@${String(k)}`).join(', ');

    const query = `
      INSERT INTO ${this.tableName} (${columns})
      OUTPUT INSERTED.*
      VALUES (${valuesParams})
    `;

    const request = pool.request();

    for (const key of keys) {
      request.input(key as string, data[key]);
    }

    const result = await request.query(query);
    return result.recordset[0] as T;
  }

  async delete(id: T[PK]): Promise<void> {
    const pool = await poolPromise;

    const query = `DELETE FROM ${this.tableName} WHERE ${this.primaryKeyName} = @id`;
    await pool.request()
      .input('id', id)
      .query(query);
  }
}
