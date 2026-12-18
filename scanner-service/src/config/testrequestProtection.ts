
import {
  launchBrowser,
  createProtectedPage,
} from "./browser.js";

async function testRequestProtection() {
  const browser = await launchBrowser();

  try {
    const page = await createProtectedPage(browser);

    console.log("Testing protected browser...");

    await page.goto("https://example.com", {
      waitUntil: "networkidle2",
      timeout: 30000,
    });

    console.log("Page title:", await page.title());
    console.log("Final URL:", page.url());
    console.log("Protected browser test passed!");
  } finally {
    await browser.close();
  }
}

testRequestProtection().catch((error) => {
  console.error("Protection test failed:", error);
  process.exitCode = 1;
});
