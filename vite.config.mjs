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

export default defineConfig({
  resolve: {
    alias: {
      '@': '/src',
    },
    extensions: ['.ts', '.tsx', '.js', '.jsx'],
  },
  plugins: [react(), resumeInDev()],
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
