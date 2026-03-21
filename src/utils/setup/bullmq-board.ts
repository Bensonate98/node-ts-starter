import { createBullBoard } from '@bull-board/api';
import { ExpressAdapter } from '@bull-board/express';
import { BullMQAdapter } from '@bull-board/api/bullMQAdapter';
import { type Express } from 'express';
import { container } from 'tsyringe';
import BaseQueueService from '../../services/base-queue.service';
import { initWorkers } from '../../services/workers.service';

/**
 * BullMQ Board
 * @param app
 */
function bullMQBoardSetup(app: Express) {
  const queueService = container.resolve(BaseQueueService);
  const serverAdapter = new ExpressAdapter();
  serverAdapter.setBasePath('/api/v1/board');

  // Initialize the workers
  initWorkers();

  // Create Adapter for each registered queue
  const bullQueue: BullMQAdapter[] = [];
  for (const q of queueService.queues) {
    bullQueue.push(new BullMQAdapter(q));
  }

  createBullBoard({
    queues: bullQueue,
    serverAdapter,
  });

  app.use('/api/v1/board', serverAdapter.getRouter());
}

export default bullMQBoardSetup;
