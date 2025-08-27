import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { Worker } from '@temporalio/worker';
import { hotelWorkflow } from './workflows/hotelWorkflow';
import { fetchSupplierA, fetchSupplierB } from './activities/supplierActivities';
import { hotelRoutes } from './routes/hotelRoutes';
import { supplierRoutes } from './routes/supplierRoutes';
import { redisClient } from './config/redis';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', hotelRoutes);
app.use('/', supplierRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start Temporal Worker
async function startTemporalWorker() {
  const worker = await Worker.create({
    workflowsPath: require.resolve('./workflows/hotelWorkflow'),
    activities: {
      fetchSupplierA,
      fetchSupplierB,
    },
    taskQueue: 'hotel-orchestrator',
  });

  await worker.run();
  console.log('Temporal Worker started');
}

// Start the server
async function startServer() {
  try {
    // Connect to Redis
    await redisClient.connect(); 
    console.log('Connected to Redis');

    // Start Temporal Worker
    await startTemporalWorker();

    // Start Express server
    app.listen(PORT, () => {
      console.log(`Hotel Offer Orchestrator running on port ${PORT}`);
      console.log(`Health check: http://localhost:${PORT}/health`);
      console.log(`API docs: http://localhost:${PORT}/api/hotels?city=delhi`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('Shutting down gracefully...');
  await redisClient.quit();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('Shutting down gracefully...');
  await redisClient.quit();
  process.exit(0);
});

startServer();

