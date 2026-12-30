// The AI study assistant. The page does everything except the queries: those live in ../exercise/queries.
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { connectRedis, runQuery } from "../../../scripts/redis-queries.mjs";

const moduleDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const port = Number(process.env.PORT ?? 3000);
const queries = ["1-save-message", "2-read-chat", "2-forget-chat", "3-read-answer", "3-save-answer", "3-count-question", "4-count-topic", "4-top-topics"];
let redis = null;

async function run(name, params) {
  if (!queries.includes(name)) throw new Error(`Unknown query: ${name}`);
  if (!redis?.isReady) redis = await connectRedis();
  // The file is read every time, so a saved change works at once.
  return runQuery(redis, join(moduleDir, "exercise", "queries", `${name}.redis`), params);
}

createServer(async (req, res) => {
  const json = (status, data) => res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(data));
  if (req.method === "GET" && req.url === "/") {
    return res.writeHead(200, { "content-type": "text/html; charset=utf-8" }).end(readFileSync(join(moduleDir, "demos", "assistant.html")));
  }
  if (req.method === "GET" && req.url === "/api/hello") return json(200, { app: "assistant" });
  // Asking for JSON also keeps other websites from sending commands to this server.
  if (req.method === "POST" && req.url === "/api/run" && req.headers["content-type"] === "application/json") {
    try {
      let body = "";
      for await (const chunk of req) body += chunk;
      const { name, params } = JSON.parse(body);
      return json(200, await run(name, params));
    } catch (error) { return json(200, { error: error.message }); }
  }
  json(404, { error: "Not found" });
}).listen(port, "127.0.0.1", () => console.log(`\nYour assistant: http://localhost:${port}\nChange a file in exercise/queries, save it, and ask again. Press Ctrl+C to stop.\n`));
