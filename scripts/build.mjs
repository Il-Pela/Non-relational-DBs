// npm run build -> dist/<module>/slides.html, with demos next to it.  npm run pdf -> also slides.pdf (needs Chrome or Edge).
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { course, root } from "./course.mjs";

const dist = join(root, "dist");
const marp = join(root, "node_modules", "@marp-team", "marp-cli", "marp-cli.js");
if (!existsSync(marp)) { console.error("First run: npm install"); process.exit(1); }
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);

// Theme = theme/course.css + colours from course.yaml + fonts, embedded so slides work offline.
const font = (pkg, family, weight) => {
  const file = join(root, "node_modules", "@fontsource", pkg, "files", `${pkg}-latin-${weight}-normal.woff2`);
  return `@font-face{font-family:"${family}";font-weight:${weight};src:url(data:font/woff2;base64,${readFileSync(file, "base64")}) format("woff2")}`;
};
const fonts = [font("raleway", "Raleway", 700), font("source-sans-3", "Source Sans 3", 400), font("source-sans-3", "Source Sans 3", 700)].join("\n");
const colours = `:root{${Object.entries(course.theme).map(([k, v]) => `--${k}:${v}`).join(";")}}`;
const theme = join(dist, "theme.css");
writeFileSync(theme, `${readFileSync(join(root, "theme", "course.css"), "utf8")}\n${colours}\n${fonts}\n`);

for (const module of course.modules.filter((m) => m.status === "ready")) {
  const source = join(root, "modules", module.id);
  const out = join(dist, module.id);
  const text = readFileSync(join(source, "slides.md"), "utf8")
    .replace(/\{\{(\w+)\}\}/g, (_, key) => course[key] ?? module[key]);

  // Every deck must end with its sources, and every [n] on a slide must be listed there.
  const [body, ...rest] = text.split(/^# Sources.*$/m);
  const sources = rest.join("\n");
  if (!sources) throw new Error(`${module.id}: add a "# Sources" slide`);
  const listed = new Set([...sources.matchAll(/^(\d+)\. /gm)].map((m) => m[1]));
  const used = new Set([...body.matchAll(/class="src">([^<]*)</g)].flatMap((m) => m[1].match(/\d+/g) ?? []));
  for (const n of used) if (!listed.has(n)) throw new Error(`${module.id}: source [${n}] is not listed`);
  for (const n of listed) if (!used.has(n)) throw new Error(`${module.id}: source ${n} is never used`);

  // Every slide needs speaker notes: a comment that is not a Marp setting like <!-- _class: lead -->.
  const slides = text.replace(/^---\n[\s\S]*?\n---\n/, "").split(/^---$/m);
  slides.forEach((slide, i) => { if (!/<!--(?! *_)/.test(slide)) throw new Error(`${module.id}: slide ${i + 1} has no speaker notes`); });

  mkdirSync(out);
  for (const folder of ["images", "demos"]) if (existsSync(join(source, folder))) cpSync(join(source, folder), join(out, folder), { recursive: true });
  const input = join(out, "slides.md");
  writeFileSync(input, text);
  for (const format of process.argv.includes("--pdf") ? ["html", "pdf"] : ["html"]) {
    const flags = format === "pdf" ? ["--pdf", "--allow-local-files"] : [];
    const run = spawnSync(process.execPath, [marp, "--no-stdin", "--config-file", join(root, ".marprc.yml"), input, "--theme", theme, ...flags, "-o", join(out, `slides.${format}`)], { stdio: "inherit" });
    if (run.status !== 0) process.exit(run.status ?? 1);
  }
  rmSync(input);
}
rmSync(theme);
console.log("\n✅ Slides are in the dist folder. To open them: npm start\n");
