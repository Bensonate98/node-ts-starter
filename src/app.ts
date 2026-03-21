import express, { ErrorRequestHandler } from 'express';
import cors from 'cors';
import errorHandler from './middlewares/errorHandler';
import bullMQBoardSetup from './utils/setup/bullmq-board';

const app = express();

// middlewares
app.use(express.json());
app.use(cors());

// Setup Bull Board
bullMQBoardSetup(app);

// routes
app.get('/', (req, res) => {
  res.send('Your app is running');
});

// error handler
app.use(errorHandler as ErrorRequestHandler);

export default app;
