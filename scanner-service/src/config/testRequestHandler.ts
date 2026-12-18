
import { handleRequest } from "./requestProtection.js";
import type { HTTPRequest } from "puppeteer";

async function testBlockedRequest(url: string) {
  let aborted = false;
  let continued = false;

  const mockRequest = {
    url: () => url,
    isInterceptResolutionHandled: () => false,
    abort: async () => {
      aborted = true;
    },
    continue: async () => {
      continued = true;
    },
  } as unknown as HTTPRequest;

  await handleRequest(mockRequest);

  console.log("URL:", url);
  console.log("Aborted:", aborted);
  console.log("Continued:", continued);

  if (!aborted || continued) {
    throw new Error(`Security test failed for ${url}`);
  }

  console.log("PASS: Restricted request blocked.\n");
}

async function runTests() {
  await testBlockedRequest("http://127.0.0.1:8081");
  await testBlockedRequest("http://169.254.169.254");
  console.log("All request-handler tests passed!");
}

runTests().catch((error) => {
  console.error("Test suite failed:", error);
  process.exitCode = 1;
});
