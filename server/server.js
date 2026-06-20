import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB, getDbStatus } from './config/db.js';
import recipeRoutes from './routes/recipeRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';
import { seedMockData } from './controllers/recipeController.js';

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Root test route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Routes
app.use('/api/recipes', recipeRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Recipe Sharing Platform API is active',
    database: getDbStatus() ? 'Connected' : 'Offline (Mock Mode Active)',
  });
});

// Error handling middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Initialize DB and Start Server
const startServer = async () => {
  await connectDB();
  await seedMockData();
  app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  });
};

startServer();
