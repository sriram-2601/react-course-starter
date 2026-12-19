import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

test('ReactCourse has React entrypoints, Vite plugin config, and App component', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  assert.ok(pkg.dependencies.react);
  assert.ok(pkg.dependencies['react-dom']);
  assert.ok(pkg.devDependencies['@vitejs/plugin-react']);
  assert.ok(fs.existsSync(path.join(root, 'vite.config.js')));
  assert.ok(fs.existsSync(path.join(root, 'src', 'main.jsx')));
  assert.ok(fs.existsSync(path.join(root, 'src', 'App.jsx')));
});
