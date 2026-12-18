
import { launchBrowser } from "./browser.js";

async function testBrowser() {
  const browser = await launchBrowser();

  try {
    const page = await browser.newPage();

    await page.goto("https://example.com");

    console.log("Browser launched successfully!");
    console.log("Page title:", await page.title());
    console.log("Browser version:", await browser.version());
  } finally {
    await browser.close();
  }
}

testBrowser().catch(console.error);
