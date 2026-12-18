
import {
  connectRabbitMQ,
  connectPublisherChannel,
  SCAN_QUEUE,
  RETRY_QUEUE,
  DEAD_QUEUE,
  MAX_RETRIES,
} from "./rabbitmq.js";

import { runAccessibilityScan } from "../scanner/scannerEngine.js";
import { publishScanResult } from "./scanResultPublisher.js";

import type { ScanJob } from "../types/scanJob.js";

interface RetryMessage extends ScanJob {
  retryCount: number;
}

async function publishAndConfirm(
  queue: string,
  job: RetryMessage,
  extraFields: Record<string, unknown> = {}
): Promise<void> {
  const publisher = await connectPublisherChannel();

  publisher.sendToQueue(
    queue,
    Buffer.from(
      JSON.stringify({
        ...job,
        ...extraFields,
      })
    ),
    {
      persistent: true,
      contentType: "application/json",
      messageId: job.jobId,
    }
  );

  await publisher.waitForConfirms();
}

export async function startScanConsumer(): Promise<void> {
  const channel = await connectRabbitMQ();

  await channel.prefetch(1);

  await channel.consume(SCAN_QUEUE, async (message) => {
    if (!message) return;

    let job: RetryMessage;

    try {
      const parsed = JSON.parse(
        message.content.toString()
      ) as Partial<RetryMessage>;

      if (
        typeof parsed.jobId !== "string" ||
        typeof parsed.url !== "string" ||
        typeof parsed.requestedAt !== "string"
      ) {
        throw new Error("Invalid scan job format.");
      }

      job = {
        jobId: parsed.jobId,
        url: parsed.url,
        requestedAt: parsed.requestedAt,
        retryCount:
          typeof parsed.retryCount === "number" &&
          Number.isInteger(parsed.retryCount) &&
          parsed.retryCount >= 0
            ? parsed.retryCount
            : 0,
      };
    } catch (error) {
      console.error("[RabbitMQ] Invalid message:", error);
      channel.nack(message, false, false);
      return;
    }

    console.log(
      `[Scanner Worker] Processing job: ${job.jobId} (attempt ${job.retryCount + 1})`
    );

    try {
      const result = await runAccessibilityScan(job.url);

      console.log(
        `[Scanner Worker] Job completed: ${job.jobId}`
      );

      console.log(JSON.stringify(result.summary, null, 2));

      // Publish the complete accessibility result before acknowledging
      // the original scan job.
      await publishScanResult(job.jobId, result);

      channel.ack(message);

      console.log(
        `[Scanner Worker] Result delivered and job acknowledged: ${job.jobId}`
      );
    } catch (error) {
      const reason =
        error instanceof Error ? error.message : "Unknown scan error";

      console.error(
        `[Scanner Worker] Job failed: ${job.jobId}`,
        reason
      );

      try {
        if (job.retryCount < MAX_RETRIES) {
          const retryJob: RetryMessage = {
            ...job,
            retryCount: job.retryCount + 1,
          };

          await publishAndConfirm(RETRY_QUEUE, retryJob);

          channel.ack(message);

          console.log(
            `[RabbitMQ] Retry ${retryJob.retryCount}/${MAX_RETRIES} confirmed: ${job.jobId}`
          );
        } else {
          await publishAndConfirm(DEAD_QUEUE, job, {
            error: reason,
            failedAt: new Date().toISOString(),
          });

          channel.ack(message);

          console.error(
            `[RabbitMQ] Dead-letter transfer confirmed: ${job.jobId}`
          );
        }
      } catch (publishError) {
        console.error(
          "[RabbitMQ] Transfer failed; original message will be requeued:",
          publishError
        );

        channel.nack(message, false, true);
      }
    }
  });

  console.log(
    `[Scanner Worker] Listening on queue: ${SCAN_QUEUE}`
  );
}
