// Prints the built /resume/ page to dist/resume.pdf with headless Chrome, and
// fails if it doesn't fit on one US Letter page. Runs after `astro build`.
// Chrome: $CHROME_PATH, else the usual install location for this OS.
import { spawn, execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const PORT = 4329;
const URL_ = `http://127.0.0.1:${PORT}/resume/`;
const OUT = resolve('dist/resume.pdf');

const chrome =
  process.env.CHROME_PATH ||
  {
    win32: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    darwin: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  }[process.platform] ||
  'google-chrome';

const isWin = process.platform === 'win32';
const server = spawn(isWin ? 'npx.cmd' : 'npx', ['astro', 'preview', '--host', '127.0.0.1', '--port', String(PORT)], {
  stdio: 'ignore',
  shell: isWin,
});
const stopServer = () => {
  if (isWin) spawn('taskkill', ['/pid', String(server.pid), '/T', '/F'], { stdio: 'ignore' });
  else server.kill();
};

const profile = mkdtempSync(join(tmpdir(), 'resume-pdf-'));
try {
  // Wait for the preview server
  let up = false;
  for (let i = 0; i < 60 && !up; i++) {
    try {
      up = (await fetch(URL_)).ok;
    } catch {
      await new Promise((r) => setTimeout(r, 500));
    }
  }
  if (!up) throw new Error(`preview server didn't start on ${URL_}`);

  execFileSync(chrome, [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    '--run-all-compositor-stages-before-draw',
    '--virtual-time-budget=10000', // let the web fonts load
    `--user-data-dir=${profile}`,
    `--print-to-pdf=${OUT}`,
    URL_,
  ], { stdio: 'ignore' });

  if (!existsSync(OUT)) throw new Error('Chrome did not write the PDF');
  const pages = (readFileSync(OUT, 'latin1').match(/\/Type\s*\/Page(?!s)/g) || []).length;
  if (pages !== 1) throw new Error(`resume.pdf has ${pages} pages; it must fit on one (trim bullets or lower printLimit in src/data/resume.ts)`);
  console.log('resume.pdf: 1 page');
} catch (err) {
  console.error(`resume.pdf failed: ${err.message}`);
  process.exitCode = 1;
} finally {
  stopServer();
  rmSync(profile, { recursive: true, force: true });
}
