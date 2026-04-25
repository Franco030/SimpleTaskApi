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
export type CreateProjectDTO = Omit<Project, 'project_id'>;
export const CreateProjectSchema = ProjectSchema.omit({ project_id: true });
export const projectColumns = Object.keys(ProjectSchema.shape);
export const tableName = 'Projects';
export const primaryKey = 'project_id' as const;
