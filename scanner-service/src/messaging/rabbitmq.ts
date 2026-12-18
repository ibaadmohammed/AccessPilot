
import amqp, {
  type Channel,
  type ChannelModel,
  type ConfirmChannel,
} from "amqplib";

const RABBITMQ_URL =
  process.env.RABBITMQ_URL || "amqp://localhost:5672";

export const SCAN_QUEUE = "accesspilot_scans";
export const RETRY_QUEUE = "accesspilot_scans_retry";
export const DEAD_QUEUE = "accesspilot_scans_dead";
export const RESULT_QUEUE = "accesspilot_scan_results";

export const MAX_RETRIES = 3;
export const RETRY_DELAY = 10_000;

let connection: ChannelModel | null = null;
let consumerChannel: Channel | null = null;
let publisherChannel: ConfirmChannel | null = null;

async function getConnection(): Promise<ChannelModel> {
  if (connection) return connection;

  const newConnection = await amqp.connect(RABBITMQ_URL);

  newConnection.on("error", (error) => {
    console.error("[RabbitMQ] Connection error:", error.message);
  });

  newConnection.on("close", () => {
    console.warn("[RabbitMQ] Connection closed.");
    connection = null;
    consumerChannel = null;
    publisherChannel = null;
  });

  connection = newConnection;
  return newConnection;
}

export async function connectRabbitMQ(): Promise<Channel> {
  if (consumerChannel) return consumerChannel;

  const conn = await getConnection();
  const channel = await conn.createChannel();

  await channel.assertExchange("accesspilot.scan.dlx", "direct", {
    durable: true,
  });

  await channel.assertQueue(DEAD_QUEUE, {
    durable: true,
  });

  await channel.bindQueue(
    DEAD_QUEUE,
    "accesspilot.scan.dlx",
    "dead"
  );

  await channel.assertQueue(RETRY_QUEUE, {
    durable: true,
    arguments: {
      "x-message-ttl": RETRY_DELAY,
      "x-dead-letter-exchange": "",
      "x-dead-letter-routing-key": SCAN_QUEUE,
    },
  });

  await channel.assertQueue(SCAN_QUEUE, {
    durable: true,
    arguments: {
      "x-dead-letter-exchange": "accesspilot.scan.dlx",
      "x-dead-letter-routing-key": "dead",
    },
  });

  await channel.assertQueue(RESULT_QUEUE, {
    durable: true,
  });

  consumerChannel = channel;

  console.log("[RabbitMQ] Consumer channel connected.");
  console.log("[RabbitMQ] Main, retry and dead-letter queues ready.");
  console.log(`[RabbitMQ] Results queue ready: ${RESULT_QUEUE}`);

  return channel;
}

export async function connectPublisherChannel(): Promise<ConfirmChannel> {
  if (publisherChannel) return publisherChannel;

  const conn = await getConnection();
  const channel = await conn.createConfirmChannel();

  await channel.assertQueue(SCAN_QUEUE, {
    durable: true,
    arguments: {
      "x-dead-letter-exchange": "accesspilot.scan.dlx",
      "x-dead-letter-routing-key": "dead",
    },
  });

  await channel.assertQueue(RESULT_QUEUE, {
    durable: true,
  });

  publisherChannel = channel;

  console.log("[RabbitMQ] Publisher confirm channel connected.");

  return channel;
}

export async function closeRabbitMQ(): Promise<void> {
  const currentPublisher = publisherChannel;
  const currentConsumer = consumerChannel;
  const currentConnection = connection;

  publisherChannel = null;
  consumerChannel = null;
  connection = null;

  if (currentPublisher) {
    await currentPublisher.close().catch(() => undefined);
  }

  if (currentConsumer) {
    await currentConsumer.close().catch(() => undefined);
  }

  if (currentConnection) {
    await currentConnection.close().catch(() => undefined);
  }

  console.log("[RabbitMQ] Connection closed.");
}
