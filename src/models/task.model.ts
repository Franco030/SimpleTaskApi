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
export const taskColumns = Object.keys(TaskSchema.shape);
