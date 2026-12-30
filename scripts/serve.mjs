// npm start -> opens the interactive demos (and the slides, if they were built).
import { createServer } from "node:http";
import { readFile, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { extname, join, normalize, sep } from "node:path";
import { root, course } from "./course.mjs";

const port = Number(process.env.PORT ?? 8080);
const types = { ".html": "text/html", ".svg": "image/svg+xml", ".png": "image/png", ".pdf": "application/pdf", ".css": "text/css", ".js": "text/javascript" };
const publicDirs = ["modules", "dist"].map((d) => join(root, d) + sep);

async function home() {
  let list = "";
  for (const m of course.modules.filter((m) => m.status === "ready")) {
    const demos = (await readdir(join(root, "modules", m.id, "demos"))).filter((f) => f.endsWith(".html"));
    const slides = existsSync(join(root, "dist", m.id, "slides.html")) ? `<li><a href="/dist/${m.id}/slides.html">Slides</a></li>` : "";
    list += `<h2>${m.title}</h2><ul>${slides}${demos.map((f) => `<li><a href="/modules/${m.id}/demos/${f}">Demo: ${f.replace(".html", "").replaceAll("-", " ")}</a></li>`).join("")}</ul>`;
  }
  return `<!doctype html><html lang="en"><meta charset="utf-8"><title>${course.title}</title><body style="font:20px/1.6 sans-serif;max-width:700px;margin:40px auto;padding:0 20px"><h1>${course.title}</h1>${list}</body></html>`;
}

createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    if (path === "/") return res.writeHead(200, { "content-type": "text/html; charset=utf-8" }).end(await home());
    const file = normalize(join(root, path));
    if (!publicDirs.some((dir) => file.startsWith(dir))) throw new Error("outside the public folders");
    const body = await readFile(file);
    res.writeHead(200, { "content-type": `${types[extname(file)] ?? "text/plain"}; charset=utf-8` }).end(body);
  } catch {
    res.writeHead(404).end("Page not found");
  }
}).listen(port, "127.0.0.1", () => console.log(`\nDemos ready: http://localhost:${port}\nPress Ctrl+C to stop.\n`));
