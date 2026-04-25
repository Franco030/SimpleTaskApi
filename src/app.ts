import express from 'express';
import taskRoutes from './routes/task.routes.js';
import projectRoutes from './routes/project.routes.js';

const app = express();

app.use(express.json());

app.use('/api', taskRoutes);
app.use('/api', projectRoutes);

export default app;
