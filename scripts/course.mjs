// Shared helpers: where the course lives and how to find a module.
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";

export const root = join(dirname(fileURLToPath(import.meta.url)), "..");
export const readYaml = (path) => parse(readFileSync(path, "utf8"));
export const course = readYaml(join(root, "course.yaml"));

// "01" or "01-introduction" -> the module entry in course.yaml
export function findModule(name) {
  const found = course.modules.find((m) => name && (m.id === name || m.id.startsWith(`${name}-`)));
  if (!found || !existsSync(join(root, "modules", found.id))) {
    const ready = course.modules.filter((m) => m.status === "ready").map((m) => m.id.slice(0, 2));
    console.error(`Write the module number after the command. Available: ${ready.join(", ")}`);
    process.exit(1);
  }
  return { ...found, dir: join(root, "modules", found.id) };
}
