// Usage: node scripts/qa-stills.mjs <outDir> [--shots] [--times 0,0.5,2,...,last]
// --shots renders the middle frame of every shot + a contact grid; --times renders exact timestamps.
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'fs';
import path from 'path';
import {execFileSync} from 'child_process';

const args = process.argv.slice(2);
const outDir = path.resolve(args[0] || 'out/qa');
fs.mkdirSync(outDir, {recursive: true});
const shell = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const browserExecutable = fs.existsSync(shell) ? shell : undefined;
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id: process.env.COMP || 'February', browserExecutable});
const fps = composition.fps, last = composition.durationInFrames - 1;
const jobs = [];
if (args.includes('--shots')) {
  const tl = JSON.parse(fs.readFileSync('src/data/timeline.json', 'utf8')).shots;
  for (const s of tl) jobs.push({frame: Math.min(last, Math.round(((s.start + s.end) / 2) * fps)), name: `shot_${String(s.id).padStart(2, '0')}.png`});
}
const ti = args.indexOf('--times');
if (ti >= 0) {
  for (const t of args[ti + 1].split(',')) {
    const frame = t === 'last' ? last : Math.min(last, Math.round(parseFloat(t) * fps));
    jobs.push({frame, name: t === 'last' ? `t_final_${(last / fps).toFixed(2)}s.png` : `t_${String(t).padStart(5, '0')}s.png`});
  }
}
for (const j of jobs) {
  await renderStill({composition, serveUrl, output: path.join(outDir, j.name), frame: j.frame, browserExecutable, imageFormat: 'png', scale: 1});
  process.stdout.write('.');
}
console.log(`\n${jobs.length} stills -> ${outDir}`);
if (args.includes('--shots')) {
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-pattern_type', 'glob', '-i', path.join(outDir, 'shot_*.png'), '-vf', 'scale=270:480,tile=9x6:padding=4', '-frames:v', '1', path.join(outDir, 'grid.png')]);
  console.log('grid ->', path.join(outDir, 'grid.png'));
}
