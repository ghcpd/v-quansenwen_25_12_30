import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = __dirname;
const isWindows = process.platform === 'win32';
const script = isWindows ? 'run_test.bat' : './run_test.sh';

const logDir = path.join(root, 'logs');
const logPath = path.join(logDir, 'ui_test.log');
fs.mkdirSync(logDir, { recursive: true });

const timestamp = new Date().toISOString();
const header = `[${timestamp}] project=web-im features=quote,image,emoji,profile script=${script}`;
fs.appendFileSync(logPath, `${header}\n`);

const child = spawn(script, [], { cwd: root, shell: true });

child.stdout.on('data', (data) => {
  process.stdout.write(data);
  fs.appendFileSync(logPath, data.toString());
});

child.stderr.on('data', (data) => {
  process.stderr.write(data);
  fs.appendFileSync(logPath, data.toString());
});

child.on('close', (code) => {
  const status = code === 0 ? 'PASS' : 'FAIL';
  fs.appendFileSync(logPath, `[${timestamp}] status=${status}\n`);
  process.exit(code);
});
