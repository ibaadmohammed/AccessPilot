
import {
  launchBrowser,
  createProtectedPage,
  SCAN_LIMITS,
} from "../config/browser.js";

import { validateUrl } from "../config/urlValidator.js";
import { withScanTimeout } from "../config/scanTimeout.js";
import { scanAccessibility } from "./accessibilityScanner.js";
import type { ScanResult } from "../types/scan.js";

export async function runAccessibilityScan(
  inputUrl: string
): Promise<ScanResult> {
  // Validate before launching the browser.
  const validated = await validateUrl(inputUrl);

  const browser = await launchBrowser();

  try {
    return await withScanTimeout(async () => {
      const page = await createProtectedPage(browser);

      await page.goto(validated.url.href, {
        waitUntil: "domcontentloaded",
        timeout: SCAN_LIMITS.navigationTimeout,
      });

      return await scanAccessibility(page);
    }, SCAN_LIMITS.scanTimeout);
  } finally {
    // Always close Chrome, including after errors or timeouts.
    if (browser.connected) {
      await browser.close();
    }
  }
}
