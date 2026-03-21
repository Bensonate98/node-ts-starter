import { singleton } from 'tsyringe';
import { Queue } from 'bullmq';
import { emailQueue } from '../queues/email.queue';

@singleton()
export class BaseQueueService {
  public queues: Queue[] = [];

  constructor() {
    this.queues.push(emailQueue);
  }
}

export default BaseQueueService;
