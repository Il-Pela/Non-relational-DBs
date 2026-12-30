// npm run cli redis -> opens the console of a running database.
import { spawnSync } from "node:child_process";
import { root } from "./course.mjs";

const consoles = { redis: ["redis-cli"] };
const name = process.argv[2];
if (!consoles[name]) {
  console.error(`Which database? Type for example:  npm run cli redis\nAvailable: ${Object.keys(consoles).join(", ")}`);
  process.exit(1);
}
const { status } = spawnSync("docker", ["compose", "exec", name, ...consoles[name]], { cwd: root, stdio: "inherit" });
if (status) console.error(`\nIs the database running? Type:  npm run db ${name}`);
process.exitCode = status ?? 1;
