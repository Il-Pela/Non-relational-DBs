// npm run app 02 -> starts the ready-made app of a module.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { findModule } from "./course.mjs";

const server = join(findModule(process.argv[2]).dir, "app", "server.mjs");
if (!existsSync(server)) { console.error("This module has no app."); process.exit(1); }
await import(pathToFileURL(server));
