import { execFile } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const RESUME_PDF = '/Amie-Kuttruff-Resume.pdf';

/**
 * In development, the Work page's resume link gets a PDF made on the spot from the data being edited, by the same
 * script that `npm run build` runs. Without this, the dev server answers with the app's index.html instead.
 */
const resumeInDev = () => ({
  name: 'resume-in-dev',
  configureServer(server) {
    server.middlewares.use(RESUME_PDF, async (req, res) => {
      const dir = await mkdtemp(join(tmpdir(), 'resume-dev-'));
      const out = join(dir, 'resume.pdf');
      try {
        await new Promise((done, fail) => {
          execFile(process.execPath, ['--experimental-websocket', '--no-warnings', 'scripts/resume.mjs', out], { cwd: server.config.root },
            (error, stdout, stderr) => (error ? fail(new Error(stderr || error.message)) : done()));
        });
        res.setHeader('Content-Type', 'application/pdf');
        res.end(await readFile(out));
      } catch (error) {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'text/plain');
        res.end(`Could not make the resume PDF:\n${error.message}`);
      } finally {
        await rm(dir, { recursive: true, force: true });
      }
    });
  },
});

/**
 * The photos each page opens with. The page is drawn by the app's script, so without a hint the browser learns of
 * these only after that script has downloaded and run; with one, they download alongside it. A `media` query limits
 * an image to the screens that show it (the Software page shows one screenshot on a phone and two on a desktop).
 * Keep these in step with the top of each page: a stale entry costs a wasted download, not a broken page.
 */
// The same breakpoint as src/components/breakpoints.ts.
const DESKTOP = '(min-width: 913px)';
const home = [['src/img/amie-and-dog.webp']];
const software = [
  ['src/img/projects/research-tools.webp'],
  ['src/img/projects/research-reply.webp', DESKTOP],
];
const PAGE_PHOTOS = {
  '/': home,
  '/home': home,
  '/about': home,
  '/music': [['src/img/violin.webp']],
  '/knitting': [
    ['src/img/knitting/small/darkwater-1.webp'],
    ['src/img/knitting/small/darkwater-2.webp'],
    ['src/img/knitting/small/darkwater-4.webp'],
  ],
  '/software': software,
  '/projects': software,
};

/**
 * In the build, a short script at the top of index.html that asks for the opening photos of whichever page is being
 * loaded, by their final, hashed file names. Every path serves the same index.html, so the script picks by path.
 */
const preloadPagePhotos = () => ({
  name: 'preload-page-photos',
  apply: 'build',
  transformIndexHtml(html, { bundle }) {
    const built = {};
    for (const file of Object.values(bundle ?? {})) {
      for (const original of file.originalFileNames ?? []) {
        built[original] = `/${file.fileName}`;
      }
    }
    const pages = Object.fromEntries(Object.entries(PAGE_PHOTOS).map(([path, photos]) => [path, photos.map(([source, media]) => {
      if (!built[source]) {
        throw new Error(`preload-page-photos: ${source} is not in the build`);
      }
      return media ? [built[source], media] : [built[source]];
    })]));
    const script = `(function(){var p=${JSON.stringify(pages)}[location.pathname.replace(/\\/+$/,'')||'/'];`
      + '(p||[]).forEach(function(x){var l=document.createElement(\'link\');l.rel=\'preload\';l.as=\'image\';l.href=x[0];'
      + 'if(x[1])l.media=x[1];l.setAttribute(\'fetchpriority\',\'high\');document.head.appendChild(l);});})();';
    return [{ tag: 'script', children: script, injectTo: 'head' }];
  },
});

export default defineConfig({
  resolve: {
    alias: {
      '@': '/src',
    },
    extensions: ['.ts', '.tsx', '.js', '.jsx'],
  },
  plugins: [react(), resumeInDev(), preloadPagePhotos()],
  build: {
    outDir: 'build',
    assetsDir: 'static',
    emptyOutDir: true
  },
  server: {
    port: 3000,
    origin: 'http://localhost:3000'
  }
});
