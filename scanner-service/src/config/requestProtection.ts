
import type { Page, HTTPRequest } from "puppeteer";
import { validateUrl } from "./urlValidator.js";

export async function handleRequest(request: HTTPRequest): Promise<void> {
  if (request.isInterceptResolutionHandled()) {
    return;
  }

  const requestUrl = request.url();

  try {
    const parsedUrl = new URL(requestUrl);

    // Allow browser-internal resources that do not make network requests.
    if (
      ["about:", "data:", "blob:"].includes(parsedUrl.protocol)
    ) {
      await request.continue();
      return;
    }

    // Validate WebSocket destinations as HTTP/HTTPS equivalents.
    if (parsedUrl.protocol === "ws:") {
      parsedUrl.protocol = "http:";
    } else if (parsedUrl.protocol === "wss:") {
      parsedUrl.protocol = "https:";
    }

    // Reject all other unsupported protocols.
    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      throw new Error("Unsupported request protocol.");
    }

    // Validate every network destination, including redirect targets.
    await validateUrl(parsedUrl.toString());

    if (!request.isInterceptResolutionHandled()) {
      await request.continue();
    }
  } catch (error) {
    console.warn(
      `[AccessPilot] Blocked browser request: ${requestUrl}`,
      error instanceof Error ? error.message : error
    );

    if (!request.isInterceptResolutionHandled()) {
      await request.abort("blockedbyclient");
    }
  }
}

export async function protectPageRequests(page: Page): Promise<void> {
  await page.setRequestInterception(true);

  page.on("request", (request) => {
    void handleRequest(request);
  });
}
