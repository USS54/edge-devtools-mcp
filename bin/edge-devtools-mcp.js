#!/usr/bin/env node
// Lance chrome-devtools-mcp (Google LLC, Apache-2.0) avec Microsoft Edge.
// Copyright 2026 Amine MOUSSACEB. Licence Apache-2.0.

import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const EXECUTABLE_FLAGS = ['--executablePath', '--executable-path', '-e'];

function edgeCandidates() {
  const env = process.env;
  switch (process.platform) {
    case 'win32':
      return [
        env['ProgramFiles(x86)'] && join(env['ProgramFiles(x86)'], 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
        env.ProgramFiles && join(env.ProgramFiles, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
        env.LOCALAPPDATA && join(env.LOCALAPPDATA, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
      ];
    case 'darwin':
      return [
        '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
        env.HOME && join(env.HOME, 'Applications', 'Microsoft Edge.app', 'Contents', 'MacOS', 'Microsoft Edge'),
      ];
    default:
      return [
        '/usr/bin/microsoft-edge',
        '/usr/bin/microsoft-edge-stable',
        '/opt/microsoft/msedge/msedge',
      ];
  }
}

function findEdge() {
  if (process.env.EDGE_PATH) return process.env.EDGE_PATH;
  return edgeCandidates().find((path) => path && existsSync(path));
}

// Lit le `bin` déclaré par chrome-devtools-mcp : son chemin change selon les versions.
function findUpstreamBin() {
  let dir = dirname(fileURLToPath(import.meta.url));
  while (true) {
    const pkgPath = join(dir, 'node_modules', 'chrome-devtools-mcp', 'package.json');
    if (existsSync(pkgPath)) {
      const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
      return join(dirname(pkgPath), pkg.bin['chrome-devtools-mcp']);
    }
    const parent = dirname(dir);
    if (parent === dir) return undefined;
    dir = parent;
  }
}

const args = process.argv.slice(2);
const hasExecutable = args.some((arg) =>
  EXECUTABLE_FLAGS.some((flag) => arg === flag || arg.startsWith(`${flag}=`)),
);

if (!hasExecutable) {
  const edge = findEdge();
  if (!edge) {
    console.error('edge-devtools-mcp : Microsoft Edge introuvable. Définir EDGE_PATH avec le chemin de l\'exécutable.');
    process.exit(1);
  }
  args.unshift('--executablePath', edge);
}

const upstream = findUpstreamBin();
if (!upstream) {
  console.error('edge-devtools-mcp : dépendance chrome-devtools-mcp introuvable. Lancer npm install.');
  process.exit(1);
}

const child = spawn(process.execPath, [upstream, ...args], { stdio: 'inherit' });
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => child.kill(signal));
}
child.on('exit', (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  else process.exit(code ?? 0);
});
