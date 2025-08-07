import { logger } from './logger';

export async function processTask(task: any) {
  const { taskId, payload } = task;

  logger.info(`⚙️ Обработка задачи ${taskId}...`);

  if (payload.operation === 'double') {
    const result = payload.value * 2;
    logger.info(`✅ Результат: ${result}`);
  } else {
    logger.warn(`⚠️ Неизвестная операция: ${payload.operation}`);
  }
}
