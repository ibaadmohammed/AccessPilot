
import puppeteer, { type Browser, type Page } from "puppeteer";
import { protectPageRequests } from "./requestProtection.js";

const CHROME_EXECUTABLE_PATH =
  process.env.CHROME_EXECUTABLE_PATH ||
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

export const SCAN_LIMITS = {
  navigationTimeout: 30_000,
  scanTimeout: 60_000,
  maxPages: 1,
} as const;

export async function launchBrowser(): Promise<Browser> {
  return puppeteer.launch({
    headless: true,
    executablePath: CHROME_EXECUTABLE_PATH,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-background-networking",
      "--disable-extensions",
      "--disable-sync",
      "--mute-audio",
    ],
  });
}

export async function createProtectedPage(
  browser: Browser
): Promise<Page> {
  const existingPages = await browser.pages();

  if (existingPages.length > SCAN_LIMITS.maxPages) {
    throw new Error("Maximum browser page limit reached.");
  }

  const page = existingPages[0] ?? await browser.newPage();

  page.setDefaultNavigationTimeout(SCAN_LIMITS.navigationTimeout);
  page.setDefaultTimeout(SCAN_LIMITS.scanTimeout);

  await protectPageRequests(page);

  return page;
}

