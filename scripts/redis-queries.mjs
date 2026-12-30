// Runs the .redis files written by the students: one command per line, # for comments, {name} for the values from the app.
import { readFileSync } from "node:fs";
import { basename } from "node:path";
import { createClient } from "redis";

export async function connectRedis() {
  const port = Number(process.env.REDIS_PORT ?? 6379);
  const client = createClient({ RESP: 2, socket: { host: "127.0.0.1", port, reconnectStrategy: false } });
  client.on("error", () => {}); // reported by the command that fails
  try { await client.connect(); }
  catch { throw new Error("Redis is not answering. Type: npm run db redis"); }
  return client;
}

// 'SET answer:{question} "hi there"' -> ["SET", "answer:...", "hi there"]
export function parseLine(line, params = {}) {
  const words = line.match(/"[^"]*"|'[^']*'|[^\s"']+/g) ?? [];
  return words.map((word) => word.replace(/^(["'])(.*)\1$/, "$2").replace(/\{(\w+)\}/g, (_, name) => {
    if (!(name in params)) throw new Error(`I don't know {${name}}. Here you can use: ${Object.keys(params).map((p) => `{${p}}`).join(", ")}`);
    return params[name];
  }));
}

export function readQuery(file, params) {
  return readFileSync(file, "utf8").split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#")).map((l) => parseLine(l, params));
}

// Returns the commands that were sent and one reply for each. No commands = the file is still empty.
export async function runQuery(client, file, params) {
  const commands = readQuery(file, params);
  const replies = [];
  for (const command of commands) {
    try { replies.push(await client.sendCommand(command.map(String))); }
    catch (error) { throw new Error(`Redis doesn't accept "${command.join(" ")}" in ${basename(file)}: ${error.message}`); }
  }
  return { commands, replies };
}
