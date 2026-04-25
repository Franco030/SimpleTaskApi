import { z } from 'zod';

export const TaskSchema = z.object({
  id: z.number(),
  description: z.string(),
  issue_date: z.coerce.date(),
  due_date: z.coerce.date(),
  closed: z.boolean(),
});

export type Task = z.infer<typeof TaskSchema>;
export const taskColumns = Object.keys(TaskSchema.shape);
