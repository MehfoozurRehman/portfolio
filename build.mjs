import { mkdirSync, cpSync, writeFileSync, readdirSync, rmSync, watch } from 'node:fs';
import { basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { front, project } from './src/studio.mjs';
import { projects } from './src/content.mjs';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));
// Start with an empty hosting directory so deleted pages and assets stay unpublished.
if (!process.argv.includes('--watch-update')) rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
// Keep the original camera-roll references out of the site.
const originals = new Set(['student.webp', 'april-2021.webp', 'desk.webp']);
for (const dir of ['assets', 'fonts'])
  cpSync(dir, 'dist/' + dir, { recursive: true, filter: (path) => !originals.has(basename(path)) });
for (const file of readdirSync('src')) if (/\.(css|js)$/.test(file)) cpSync('src/' + file, 'dist/' + file);
const html = front();
for (const entry of ['index', 'night']) writeFileSync('dist/' + entry + '.html', html);
projects.forEach((p, i) => writeFileSync('dist/night-' + p.id + '.html', project(p, i)));
if (process.argv.includes('--dev')) {
  const { createServer } = await import('vite');
  const server = await createServer({
    root: 'dist',
    configFile: false,
    publicDir: false,
    server: { port: 5187, host: '127.0.0.1', strictPort: true },
  });
  await server.listen();
  server.printUrls();
  let pending;
  for (const dir of ['src', 'assets', 'fonts'])
    watch(dir, () => {
      clearTimeout(pending);
      pending = setTimeout(() => spawn(process.execPath, ['build.mjs', '--watch-update'], { stdio: 'inherit' }), 100);
    });
}
