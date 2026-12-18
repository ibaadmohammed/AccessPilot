import { validateUrl } from "./urlValidator.js";

const testUrls = [
  "https://example.com",
  "http://localhost:8081",
  "http://127.0.0.1",
  "http://192.168.1.1",
  "http://10.0.0.1",
  "ftp://example.com",
];

async function runTests() {
  for (const input of testUrls) {
    try {
      const result = await validateUrl(input);

      console.log("ALLOWED:", input);
      console.log("Resolved IPs:", result.resolvedAddresses);
    } catch (error) {
      console.log(
        "BLOCKED:",
        input,
        "-",
        error instanceof Error ? error.message : error
      );
    }

    console.log("-------------------------");
  }
}

runTests().catch(console.error);