// npm run db redis -> starts one database and stops the others, to save memory.
import { spawnSync } from "node:child_process";
import { root, readYaml } from "./course.mjs";

const names = Object.keys(readYaml(`${root}/docker-compose.yml`).services);
const name = process.argv[2];
if (!names.includes(name)) {
  console.error(`Which database? Type for example:  npm run db ${names[0]}\nAvailable: ${names.join(", ")}`);
  process.exit(1);
}
const compose = (...args) => spawnSync("docker", ["compose", ...args], { cwd: root, stdio: "inherit" });
const others = names.filter((n) => n !== name);
if (others.length) compose(...others.flatMap((n) => ["--profile", n]), "stop", ...others);
const result = compose("--profile", name, "up", "--detach", "--wait");
if (result.status !== 0) {
  console.error("\n❌ The database did not start. Is Docker running? Ask your teacher if you are not sure.");
  process.exit(1);
}
console.log(`\n✅ ${name} is running`);
