
import express, { type Request, type Response } from "express";
import { publishScanJob } from "./messaging/scanPublisher.js";
import { startScanConsumer } from "./messaging/scanConsumer.js";
import { closeRabbitMQ } from "./messaging/rabbitmq.js";
import { validateUrl } from "./config/urlValidator.js";

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(express.json({ limit: "10kb" }));

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({
    service: "AccessPilot Scanner",
    status: "UP",
    timestamp: new Date().toISOString(),
  });
});

app.post("/api/scans", async (req: Request, res: Response) => {
  try {
    const { url } = req.body ?? {};

    if (typeof url !== "string" || !url.trim()) {
      res.status(400).json({
        success: false,
        error: "A valid website URL is required.",
      });
      return;
    }

    await validateUrl(url);

    const job = await publishScanJob(url);

    res.status(202).json({
      success: true,
      message: "Scan job added to the queue.",
      job,
    });
  } catch (error) {
    console.error("[AccessPilot API]", error);

    res.status(500).json({
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Unable to submit scan job.",
    });
  }
});

async function startServer(): Promise<void> {
  try {
    await startScanConsumer();

    app.listen(PORT, () => {
      console.log("================================");
      console.log("AccessPilot Scanner API started");
      console.log(`Server: http://localhost:${PORT}`);
      console.log(`Health: http://localhost:${PORT}/health`);
      console.log("RabbitMQ worker connected");
      console.log("================================");
    });
  } catch (error) {
    console.error("[AccessPilot] Startup failed:", error);
    process.exitCode = 1;
    await closeRabbitMQ().catch(() => undefined);
  }
}

async function shutdown(): Promise<void> {
  console.log("[AccessPilot] Shutting down...");
  await closeRabbitMQ();
  process.exit(0);
}

process.once("SIGINT", () => {
  void shutdown();
});

process.once("SIGTERM", () => {
  void shutdown();
});

void startServer();
