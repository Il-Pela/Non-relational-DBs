// npm run check 01 -> reads modules/01-.../exercise/exercise.yaml and tests the student's files.
import { readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { parse } from "yaml";
import { findModule, readYaml, root } from "./course.mjs";
import { redisPing } from "./redis-ping.mjs";
import { connectRedis, parseLine, runQuery } from "./redis-queries.mjs";

const module = findModule(process.argv[2]);
const dir = join(module.dir, "exercise");
const exercise = readYaml(join(dir, "exercise.yaml"));
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();

function readFile(name) {
  const path = join(dir, name);
  if (!existsSync(path)) throw new Error(`I can't find the file ${name}`);
  return readFileSync(path, "utf8");
}
function readData(name) {
  const text = readFile(name);
  try { return name.endsWith(".json") ? JSON.parse(text) : parse(text); }
  catch (error) { throw new Error(`${name} has a typing mistake (comma, quote or bracket?): ${error.message.split("\n")[0]}`); }
}
// "items.0.price" -> data.items[0].price
const pick = (data, path) => path.split(".").reduce((value, key) => value?.[key], data);

// Runs a student's .redis file on test data and looks at the reply, or at the reply of a "then" command.
let redis = null;
async function redisQuery({ file, params, clean = [], before = [], after = [], times = 1, first, then, equals, between }) {
  redis ??= await connectRedis();
  const send = (line) => redis.sendCommand(parseLine(line));
  if (clean.length) await redis.sendCommand(["DEL", ...clean]);
  try {
    for (const line of before) await send(line);
    readFile(file);
    let result;
    for (let i = 0; i < times; i++) result = await runQuery(redis, join(dir, file), params);
    if (!result.commands.length) throw new Error(`${file} has no command yet. Lines with # don't count`);
    const reply = then ? await send(then) : first ? result.replies[0] : result.replies.at(-1);
    if (between) return reply >= between[0] && reply <= between[1];
    return JSON.stringify(reply) === JSON.stringify(equals);
  } finally {
    for (const line of after) await send(line);
    if (clean.length) await redis.sendCommand(["DEL", ...clean]);
  }
}

// Every check returns true/false, or throws an Error with a message for the student.
const checks = {
  redis_ping: () => redisPing(),
  redis_query: redisQuery,
  field({ file, path, equals, not, length, one_of }) {
    const value = pick(readData(file), path);
    if (value === undefined || value === null || value === "") return false;
    if (equals !== undefined) return value === equals;
    if (not !== undefined) return value !== not;
    if (length !== undefined) return Array.isArray(value) && value.length === length;
    if (one_of !== undefined) return one_of.includes(value);
    return true;
  },
  min_lines: ({ file, count }) => readFile(file).split("\n").filter((line) => line.trim()).length >= count,
  committed({ files }) {
    const paths = files.map((f) => join(dir, f));
    return paths.every((p) => git("ls-files", "--", p) !== "") && git("status", "--porcelain", "--", ...paths) === "";
  },
  pushed: () => git("rev-list", "--count", "@{upstream}..HEAD") === "0",
};

console.log(`\n${exercise.title}\n`);
let missing = 0;
for (const step of exercise.steps) {
  console.log(`${step.title}${step.optional ? " (optional)" : ""}`);
  for (const check of step.checks) {
    if (!checks[check.type]) throw new Error(`Unknown check type in exercise.yaml: ${check.type}`);
    // Saving comes last: these two checks wait until the work itself is right.
    if (missing && (check.type === "committed" || check.type === "pushed")) {
      console.log(`  ⬜ ${check.label} (finish the ❌ above first)`);
      continue;
    }
    let ok = false, reason = "";
    try { ok = await checks[check.type](check); }
    catch (error) { if (check.type !== "committed" && check.type !== "pushed") reason = error.message; } // git errors: the hint is clearer
    console.log(`  ${ok ? "✅" : step.optional ? "⬜" : "❌"} ${check.label}`);
    if (!ok) {
      if (reason) console.log(`     ${reason}`);
      console.log(`     👉 ${check.hint}`);
      if (!step.optional) missing++;
    }
  }
  console.log("");
}
redis?.destroy();
console.log(missing ? `${missing} to go. Fix the first ❌, save the file, and run the check again.\n` : "🎉 All done, great work!\n");
process.exitCode = missing ? 1 : 0;
