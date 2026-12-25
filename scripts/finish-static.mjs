// Finishes the static build in dist/client for GitHub Pages:
// - 404.html so unknown addresses load the site instead of GitHub's error page
// - .nojekyll so GitHub serves every file untouched
import { copyFileSync, existsSync, writeFileSync } from "node:fs";

const out = "dist/client";
if (!existsSync(`${out}/index.html`)) {
  console.error(`Static build failed: ${out}/index.html was not created.`);
  process.exit(1);
}
const shell = existsSync(`${out}/404/index.html`) ? `${out}/404/index.html` : `${out}/index.html`;
copyFileSync(shell, `${out}/404.html`);
writeFileSync(`${out}/.nojekyll`, "");
console.log(`Static site ready in ${out}`);
