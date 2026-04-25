import { z } from 'zod';

export const ProjectSchema = z.object({
  project_id: z.number(),
  name: z.string(),
  description: z.string(),
  start_date: z.coerce.date(),
  finished_date: z.coerce.date(),
  creator_employee_number: z.string()
});

export type Project = z.infer<typeof ProjectSchema>;
export const projectColumns = Object.keys(ProjectSchema.shape);
