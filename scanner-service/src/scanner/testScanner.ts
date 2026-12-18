
import { runAccessibilityScan } from "./scannerEngine.js";

async function testScanner() {
  console.log("Starting AccessPilot accessibility scan...\n");

  const results = await runAccessibilityScan("https://example.com");

  console.log("ACCESSIBILITY SCAN RESULTS");
  console.log("===========================");
  console.log(JSON.stringify(results, null, 2));

  console.log("\nScanner engine test passed!");
}

testScanner().catch((error) => {
  console.error(
    "Scanner engine test failed:",
    error instanceof Error ? error.message : error
  );

  process.exitCode = 1;
});
