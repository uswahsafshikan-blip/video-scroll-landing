import fs from "fs";
import path from "path";

const framesDir = path.resolve("public/frames");
const outFile = path.join(framesDir, "frames-manifest.json");

if (!fs.existsSync(framesDir)) {
  console.error("❌ Frames directory not found:", framesDir);
  process.exit(1);
}

const files = fs
  .readdirSync(framesDir)
  .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

const manifest = {
  generatedAt: new Date().toISOString(),
  frameCount: files.length,
  frames: files.map((f) => `/frames/${f}`)
};

fs.writeFileSync(outFile, JSON.stringify(manifest, null, 2));

console.log(`✅ frames-manifest.json updated (${files.length} frames)`);
