
import {
  launchBrowser,
  createProtectedPage,
} from "./browser.js";

async function testRedirectProtection() {
  const browser = await launchBrowser();

  try {
    const page = await createProtectedPage(browser);

    console.log("Testing malicious redirect protection...\n");

    try {
      await page.goto("http://127.0.0.1:9090/redirect", {
        waitUntil: "domcontentloaded",
        timeout: 15000,
      });

      console.log("Final URL:", page.url());

      if (page.url().startsWith("http://127.0.0.1:8081")) {
        console.error("FAILED: Redirect reached restricted destination.");
        process.exitCode = 1;
      } else {
        console.log("Redirect did not reach the restricted destination.");
      }
    } catch (error) {
      console.log(
        "Navigation blocked:",
        error instanceof Error ? error.message : error
      );
      console.log("Redirect protection test completed.");
    }
  } finally {
    await browser.close();
  }
}

testRedirectProtection().catch((error) => {
  console.error("Test failed:", error);
  process.exitCode = 1;
});
