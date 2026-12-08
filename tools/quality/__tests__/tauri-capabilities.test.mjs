import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../../../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');

// Commands that `fs:default` grants (read-app-specific-dirs-recursive and
// create-app-specific-dirs in tauri-plugin-fs). Anything else must be listed
// explicitly, or the call fails at runtime with "not allowed".
const FS_DEFAULT_COMMANDS = new Set([
  'exists',
  'mkdir',
  'read-dir',
  'read-file',
  'read-text-file',
  'read-text-file-lines',
  'read-text-file-lines-next',
]);

const kebab = (name) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

function sourceFiles(dir) {
  return readdirSync(new URL(dir, root), { withFileTypes: true }).flatMap(
    (entry) => {
      const path = `${dir}/${entry.name}`;
      if (entry.isDirectory())
        return entry.name === '__tests__' ? [] : sourceFiles(path);
      return /\.tsx?$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name)
        ? [path]
        : [];
    },
  );
}

function usedFsCommands() {
  const commands = new Set();
  const pattern =
    /const\s*\{([^}]*)\}\s*=\s*await import\(\s*'@tauri-apps\/plugin-fs'\s*\)|import\s*\{([^}]*)\}\s*from\s*'@tauri-apps\/plugin-fs'/g;
  for (const file of sourceFiles('src'))
    for (const match of read(file).matchAll(pattern))
      for (const name of (match[1] ?? match[2]).split(','))
        if (name.trim()) commands.add(kebab(name.trim().split(/\s+/)[0]));
  return commands;
}

const capabilities = readdirSync(new URL('src-tauri/capabilities/', root))
  .filter((name) => name.endsWith('.json'))
  .map((name) => ({
    name,
    permissions: JSON.parse(read(`src-tauri/capabilities/${name}`)).permissions,
  }));

test('the app uses at least one fs plugin command', () => {
  assert.ok(usedFsCommands().size > 0);
});

test('every capability grants each fs command the app calls', () => {
  for (const { name, permissions } of capabilities) {
    const granted = new Set(permissions.filter((p) => typeof p === 'string'));
    for (const command of usedFsCommands()) {
      const allowed =
        granted.has(`fs:allow-${command}`) ||
        (granted.has('fs:default') && FS_DEFAULT_COMMANDS.has(command));
      assert.ok(allowed, `${name} does not allow fs command "${command}"`);
    }
  }
});
