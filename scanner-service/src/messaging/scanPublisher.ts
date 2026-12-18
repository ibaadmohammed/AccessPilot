
import { randomUUID } from "node:crypto";
import {
  connectPublisherChannel,
  SCAN_QUEUE,
} from "./rabbitmq.js";
import type { ScanJob } from "../types/scanJob.js";

export async function publishScanJob(
  url: string
): Promise<ScanJob> {
  const channel = await connectPublisherChannel();

  const job: ScanJob = {
    jobId: randomUUID(),
    url,
    requestedAt: new Date().toISOString(),
  };

  const message = Buffer.from(JSON.stringify(job));

  await new Promise<void>((resolve, reject) => {
    channel.sendToQueue(
      SCAN_QUEUE,
      message,
      {
        persistent: true,
        contentType: "application/json",
        messageId: job.jobId,
        timestamp: Date.now(),
      },
      (error) => {
        if (error) {
          reject(error);
          return;
        }

        resolve();
      }
    );
  });

  console.log(
    `[RabbitMQ] Broker confirmed scan job: ${job.jobId}`
  );

  return job;
}
