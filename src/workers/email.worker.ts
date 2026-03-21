import { Worker, Job } from 'bullmq';
import { container } from 'tsyringe';
import RedisConnection from '../config/redis';
import logger from '../config/logger';

const redis = container.resolve(RedisConnection);

export const emailWorker = new Worker(
  'email-queue',
  async (job: Job) => {
    const { to, subject } = job.data;
    logger.info(`Processing email job ${job.id} to: ${to} within worker`);
    // Logic here...
  },
  { connection: redis.connection }
);

emailWorker.on('completed', (job) => {
  logger.info(`Job ${job.id} completed!`);
});

emailWorker.on('failed', (job, err) => {
  logger.error(`Job ${job?.id} failed: ${err.message}`);
});
