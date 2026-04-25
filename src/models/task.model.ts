import { z } from 'zod';

export const TaskSchema = z.object({
  task_id: z.number(),
  title: z.string(),
  description: z.string(),
  due_date: z.coerce.date(),
  issue_date: z.coerce.date(),
  update_date: z.coerce.date(),
  closed: z.boolean(),
  project_id: z.number(),
  creator_employee_number: z.string(),
  assigned_to_employee_number: z.string()
});

export type Task = z.infer<typeof TaskSchema>;
export type CreateTaskDTO = Omit<Task, 'task_id'>;
export const CreateTaskSchema = TaskSchema.omit({ task_id: true });
export const taskColumns = Object.keys(TaskSchema.shape);
export const tableName = 'Tasks';
export const primaryKey = 'task_id' as const;
