import '../workers/email.worker'; // Importing triggers initialization
import logger from '../config/logger';

export const initWorkers = () => {
  logger.info('Background Workers Initialized via Services!');
};
