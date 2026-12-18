
import {
  connectPublisherChannel,
  RESULT_QUEUE,
} from "./rabbitmq.js";

import type { ScanResult } from "../types/scan.js";
import type { ScanJobResult } from "../types/scanJob.js";

export async function publishScanResult(
  jobId: string,
  result: ScanResult
): Promise<void> {
  const channel = await connectPublisherChannel();

  const payload: ScanJobResult = {
    jobId,
    status: "completed",
    url: result.url,
    completedAt: new Date().toISOString(),
    result,
  };

  const message = Buffer.from(JSON.stringify(payload));

  await new Promise<void>((resolve, reject) => {
    channel.sendToQueue(
      RESULT_QUEUE,
      message,
      {
        persistent: true,
        contentType: "application/json",
        messageId: jobId,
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

  console.log(`[RabbitMQ] Scan result published: ${jobId}`);
}
