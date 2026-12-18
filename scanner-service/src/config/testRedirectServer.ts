
import { createServer } from "node:http";

const server = createServer((request, response) => {
  if (request.url === "/redirect") {
    response.writeHead(302, {
      Location: "http://127.0.0.1:8081",
    });
    response.end("Redirecting...");
    return;
  }

  response.writeHead(200, {
    "Content-Type": "text/plain",
  });

  response.end("Redirect test server is running.");
});

server.listen(9090, "127.0.0.1", () => {
  console.log("Redirect test server running on http://127.0.0.1:9090");
});
