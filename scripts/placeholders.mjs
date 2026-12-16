// Makes src/img/placeholders.ts: a tiny copy of each photo and screenshot, 16 pixels on its longer side, that the page
// shows blurred in the photo's place until the photo itself arrives. Run it after adding or changing a photo:
//   node scripts/placeholders.mjs
// It needs macOS's sips, to shrink each photo smoothly, and cwebp (brew install webp). The result is checked in, so
// building the site needs neither.
import { execFileSync } from 'node:child_process';
import {
  mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';

const IMG = 'src/img';
const OUT = join(IMG, 'placeholders.ts');

// The photos and screenshots: not the logos, the app icons, or the Knitting thumbnails, which are the same pictures as
// the full photos and share their placeholders.
const sources = [
  join(IMG, 'amie-and-dog.webp'),
  join(IMG, 'violin.webp'),
  ...readdirSync(join(IMG, 'knitting')).filter((f) => f.endsWith('.webp')).map((f) => join(IMG, 'knitting', f)),
  ...readdirSync(join(IMG, 'projects')).filter((f) => f.endsWith('.webp') && !f.endsWith('-icon.webp'))
    .map((f) => join(IMG, 'projects', f)),
].sort();

const dir = mkdtempSync(join(tmpdir(), 'placeholders-'));
const entries = [];
try {
  for (const source of sources) {
    const name = basename(source, '.webp');
    const small = join(dir, `${name}.png`);
    const out = join(dir, `${name}.webp`);
    // sips averages every pixel into the small copy; cwebp's own resize samples, and loses the colors.
    execFileSync('sips', ['-s', 'format', 'png', '-Z', '16', source, '--out', small], { stdio: 'ignore' });
    // At this size, ordinary WebP compression washes the color out of the picture; high quality with sharp_yuv keeps
    // it, at about 200 bytes a photo.
    execFileSync('cwebp', ['-quiet', '-q', '90', '-sharp_yuv', '-m', '6', small, '-o', out], { stdio: 'ignore' });
    const data = readFileSync(out);
    // A lossy WebP ("VP8 ") keeps its width and height, 14 bits each, at bytes 26 to 29.
    const width = data.readUInt16LE(26) & 0x3fff;
    const height = data.readUInt16LE(28) & 0x3fff;
    if (data.toString('ascii', 12, 16) !== 'VP8 ' || !width || !height) {
      throw new Error(`Could not read the size of the placeholder for ${source}`);
    }
    entries.push(`  '${name}': [${width}, ${height}, '${data.toString('base64')}'],`);
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}

writeFileSync(OUT, `// Made by scripts/placeholders.mjs: run it again after adding or changing a photo.
// Each photo's file name, without its extension, gives a WebP copy 16 pixels on its longer side: its width, height, and base64 bytes.
const placeholders: Record<string, [number, number, string]> = {
${entries.join('\n')}
};

export default placeholders;
`);
console.log(`Wrote ${entries.length} placeholders to ${OUT}`);
