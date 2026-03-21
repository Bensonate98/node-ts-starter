import { singleton } from 'tsyringe';
import { ConnectionOptions } from 'bullmq';
import { REDIS_HOST, REDIS_PORT, REDIS_PASSWORD } from './env';

@singleton()
export class RedisConnection {
  public readonly connection: ConnectionOptions;

  constructor() {
    this.connection = {
      host: REDIS_HOST || 'localhost',
      port: Number(REDIS_PORT) || 6379,
      password: REDIS_PASSWORD || undefined,
    };
  }
}

export default RedisConnection;
