/**
 * Gera preview-dist/index.html: o app inteiro num único HTML (JS + CSS
 * inline), com roteamento em memória. Útil pra compartilhar um protótipo
 * jogável sem servidor. Uso: node scripts/build-preview.mjs
 */
import { build } from "esbuild";
import postcss from "postcss";
import tailwind from "@tailwindcss/postcss";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "preview-dist");
const shim = (f) => path.join(root, "scripts/preview", f);

const js = await build({
  entryPoints: [shim("entry.tsx")],
  bundle: true,
  write: false,
  minify: true,
  format: "iife",
  target: "es2020",
  jsx: "automatic",
  tsconfig: path.join(root, "tsconfig.json"),
  alias: { "next/link": shim("next-link.tsx"), "next/navigation": shim("next-navigation.ts") },
  // O frame do artifact bloqueia outros sites: o preview fica só no aparelho.
  define: {
    "process.env.NODE_ENV": '"production"',
    "process.env.NEXT_PUBLIC_PROGRESS_BACKEND": '"local"',
    "process.env.NEXT_PUBLIC_SUPABASE_URL": '""',
    "process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY": '""',
  },
  logLevel: "error",
});

// O preview é um HTML único: embute as imagens de /public/images como data URI
let bundle = js.outputFiles[0].text;
for (const m of new Set(bundle.match(/\/images\/[\w\-/]+\.(?:webp|png|jpe?g)/g) ?? [])) {
  const file = path.join(root, "public", m);
  if (!existsSync(file)) continue;
  const ext = path.extname(file).slice(1).replace("jpg", "jpeg");
  const uri = `data:image/${ext};base64,${(await readFile(file)).toString("base64")}`;
  bundle = bundle.split(`"${m}"`).join(`"${uri}"`);
}

const cssSrc = await readFile(path.join(root, "src/app/globals.css"), "utf8");
const css = await postcss([tailwind({ base: root })]).process(cssSrc, { from: path.join(root, "src/app/globals.css") });

// Mesmas CSS vars que o layout.tsx injeta
const cfg = await readFile(path.join(root, "src/config/app.config.ts"), "utf8");
const theme = cfg.match(/theme:\s*{([\s\S]*?)}/)[1];
const vars = [...theme.matchAll(/(\w+):\s*"([^"]+)"/g)]
  .map(([, k, v]) => `--vp-${k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}:${v}`)
  .join(";");

const html = `<!DOCTYPE html>
<html lang="pt-BR" style="${vars};--font-nunito:'Nunito'">
<head>
<meta charset="utf-8">
<title>VendePlay</title>
<meta name="claude:search" content="VendePlay é um app de microlearning gamificado sobre e-commerce e vendas online, no estilo de apps de idiomas com trilha, XP, ofensiva e vidas. O jogador faz onboarding, segue uma trilha de lições com quizzes, batalhas visuais de anúncios, simulador de margem e um chefão de atendimento. Visual mobile em índigo e laranja com botões táteis 3D.">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@500;600;700;800;900&display=swap" rel="stylesheet">
<style>${css.css}</style>
</head>
<body class="app-backdrop">
<div id="root"></div>
<script>${bundle.replace(/<\/script/gi, "<\\/script")}</script>
</body>
</html>`;

await mkdir(out, { recursive: true });
await writeFile(path.join(out, "index.html"), html);
console.log(`preview-dist/index.html (${(html.length / 1024).toFixed(0)} KB)`);
