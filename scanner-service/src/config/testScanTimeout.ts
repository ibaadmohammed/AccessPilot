
import { withScanTimeout } from "./scanTimeout.js";

async function testScanTimeout() {
  console.log("Testing scan timeout...\n");

  try {
    await withScanTimeout(
      () => new Promise<void>(() => {}),
      2000
    );

    console.error("FAILED: Timeout did not trigger.");
    process.exitCode = 1;
  } catch (error) {
    console.log(
      "Timeout triggered:",
      error instanceof Error ? error.message : error
    );

    console.log("\nPASS: Scan timeout test successful!");
  }
}

testScanTimeout();
