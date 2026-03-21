import { Queue } from 'bullmq';
import { container } from 'tsyringe';
import RedisConnection from '../config/redis';

const redis = container.resolve(RedisConnection);

export const emailQueue = new Queue('email-queue', {
  connection: redis.connection,
  defaultJobOptions: {
    attempts: 3,
    backoff: { type: 'exponential', delay: 1000 },
  },
});
