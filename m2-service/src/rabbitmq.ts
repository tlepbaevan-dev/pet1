import amqp from 'amqplib';
import { processTask } from './worker';
import { logger } from './logger';

const RABBITMQ_URL = process.env.RABBITMQ_URL || 'amqp://localhost';
const QUEUE_NAME = 'task_queue';

export async function startConsumer() {
  try {
    const connection = await amqp.connect(RABBITMQ_URL);
    const channel = await connection.createChannel();

    await channel.assertQueue(QUEUE_NAME, { durable: true });

    logger.info('📨 Ожидание сообщений в очереди:', QUEUE_NAME);

    channel.consume(
      QUEUE_NAME,
      async (msg) => {
        if (!msg) return;

        const content = msg.content.toString();
        logger.info('📥 Получено сообщение:', content);

        const task = JSON.parse(content);
        await processTask(task);

        channel.ack(msg);
      },
      { noAck: false }
    );
  } catch (error) {
    logger.error('❌ Ошибка подключения к RabbitMQ:', error);
  }
}
