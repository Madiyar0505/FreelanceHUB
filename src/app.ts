import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { freelancerRoutes } from './routes/freelancer.routes';
import { projectRoutes } from './routes/project.routes';
import { errorHandler } from './middleware/error.middleware';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, '../public')));

// API Routes
app.use('/api/freelancers', freelancerRoutes);
app.use('/api/projects', projectRoutes);

// Serve index.html for all routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Error handling
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Open http://localhost:${PORT} in your browser`);
});

export default app; 