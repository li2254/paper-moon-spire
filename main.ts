// 纸月塔 Paper Moon Spire — Node 入口
// 把 game/ 与 screenshots/ 暂存到输出目录，并用官方库写出 dossier.json 供平台读取。
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root: string = dirname(fileURLToPath(import.meta.url));
const dist: string = process.env.MAKEFUN_OUTPUT_DIR ?? join(root, "dist");

function stageDir(name: string): string[] {
  const src: string = join(root, name);
  if (!existsSync(src)) return [];
  const dst: string = join(dist, name);
  mkdirSync(dst, { recursive: true });
  cpSync(src, dst, { recursive: true });
  return readdirSync(src)
    .filter((f: string) => statSync(join(src, f)).isFile())
    .sort();
}

mkdirSync(dist, { recursive: true });
const gameFiles: string[] = stageDir("game");
const screenshots: string[] = stageDir("screenshots")
  .filter((f: string) => /\.(png|jpe?g|webp)$/i.test(f));

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(dist, "dossier.json"), buildDossier(dist, caps));
console.log("Paper Moon Spire staged:", gameFiles.length, "game files,",
  screenshots.length, "screenshots -> dist/ + dossier.json");
