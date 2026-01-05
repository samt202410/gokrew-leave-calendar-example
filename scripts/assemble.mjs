import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "dist");

const apps = [
  { name: "shell", from: "apps/shell/dist", to: "" },
  { name: "bolt", from: "apps/bolt/dist", to: "bolt" },
  { name: "lovable", from: "apps/lovable/dist", to: "lovable" },
];

function rm(p) {
  if (fs.existsSync(p)) fs.rmSync(p, { recursive: true, force: true });
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

rm(outDir);
fs.mkdirSync(outDir, { recursive: true });

for (const app of apps) {
  const src = path.join(root, app.from);
  if (!fs.existsSync(src)) {
    console.error(`Missing build output for ${app.name}: ${src}`);
    process.exit(1);
  }
  const dest = path.join(outDir, app.to);
  copyDir(src, dest);
}

console.log("✅ Assembled build into /dist");
