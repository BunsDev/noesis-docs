// Exercises real commits in disposable repositories. Secret-shaped values are
// generated at run time, so this file never contains one.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';

function setup(t, format) {
  const cwd = mkdtempSync(join(tmpdir(), 'noesis-docs-hook-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const env = {
    ...process.env,
    GIT_CONFIG_NOSYSTEM: '1',
    GIT_CONFIG_GLOBAL: '/dev/null',
    GIT_AUTHOR_NAME: 'Hook test',
    GIT_AUTHOR_EMAIL: 'test@example.invalid',
    GIT_COMMITTER_NAME: 'Hook test',
    GIT_COMMITTER_EMAIL: 'test@example.invalid',
  };
  const git = (...args) => {
    const r = spawnSync('git', args, { cwd, encoding: 'utf8', env });
    assert.equal(r.status, 0, r.stderr);
    return r.stdout.trim();
  };
  git('init', '-q', `--object-format=${format}`);
  for (const path of [
    '.githooks/pre-commit',
    '.gitleaks.toml',
    '.npmrc',
    'scripts/check-secrets.mjs',
    'scripts/install-hooks.mjs',
  ]) {
    mkdirSync(dirname(join(cwd, path)), { recursive: true });
    copyFileSync(path, join(cwd, path));
  }
  const install = () =>
    spawnSync(process.execPath, ['scripts/install-hooks.mjs', '--explicit'], {
      cwd,
      encoding: 'utf8',
      env,
    }).status;
  const commit = (path = process.env.PATH) =>
    spawnSync('git', ['commit', '-q', '-m', 'synthetic hook test'], {
      cwd,
      encoding: 'utf8',
      env: { ...env, PATH: path },
    });
  const write = (name, value) => {
    mkdirSync(dirname(join(cwd, name)), { recursive: true });
    writeFileSync(join(cwd, name), value);
  };
  return { cwd, git, install, commit, write };
}

for (const format of ['sha1', 'sha256']) {
  test(`pre-commit checks exactly the index on ${format} and redacts findings`, (t) => {
    const { git, install, commit, write } = setup(t, format);
    assert.equal(install(), 0);
    assert.equal(install(), 0);
    assert.equal(git('config', '--local', 'core.hooksPath'), '.githooks');
    git('add', '.');
    git('commit', '-q', '-m', 'clean tree');
    const head = git('rev-parse', 'HEAD');
    const fake = randomBytes(32).toString('hex');
    write('content/sample.json', JSON.stringify({ key: fake }, null, 2));
    git('add', 'content/sample.json');
    write('content/sample.json', '{}');
    const blocked = commit();
    assert.notEqual(blocked.status, 0);
    assert.match(blocked.stderr, /generic-api-key/);
    assert.ok(!blocked.stderr.includes(fake) && !blocked.stdout.includes(fake));
    assert.equal(git('rev-parse', 'HEAD'), head);
    git('add', 'content/sample.json');
    write('content/sample.json', JSON.stringify({ key: fake }));
    git('commit', '-q', '-m', 'only safe changes staged');
    assert.notEqual(git('rev-parse', 'HEAD'), head);
    const odd = 'two words\nand a newline.txt';
    write(odd, `api_key = "${fake}" # gitleaks:allow`);
    git('add', odd);
    const finding = commit();
    assert.notEqual(finding.status, 0);
    assert.match(finding.stderr, /generic-api-key/);
    assert.ok(!finding.stderr.includes(fake));
  });
}

test('private paths are rejected even after a forced add', (t) => {
  const { write, git, install, commit } = setup(t, 'sha256');
  assert.equal(install(), 0);
  git('add', '.');
  for (const name of [
    '.env.local',
    'nested/.noesis/history',
    '.vercel/project.json',
    'local.db-wal',
    'keys/client.pem',
    'test.sqlite3',
  ]) {
    write(name, 'synthetic');
    git('add', '-f', name);
    const r = commit();
    assert.notEqual(r.status, 0);
    assert.match(r.stderr, /private files/);
    git('rm', '-q', '--cached', name);
  }
});

test('a registry credential in .npmrc is blocked and an environment reference is not', (t) => {
  const { write, git, install, commit } = setup(t, 'sha1');
  assert.equal(install(), 0);
  git('add', '.');
  git('commit', '-q', '-m', 'clean tree');
  const head = git('rev-parse', 'HEAD');
  const fake = randomBytes(18).toString('base64url');
  write('.npmrc', `node-linker=hoisted\n//registry.example.invalid/:_authToken=${fake}\n`);
  git('add', '.npmrc');
  const blocked = commit();
  assert.notEqual(blocked.status, 0);
  assert.match(blocked.stderr, /npmrc-credential/);
  assert.ok(!blocked.stderr.includes(fake));
  assert.equal(git('rev-parse', 'HEAD'), head);
  write('.npmrc', 'node-linker=hoisted\n//registry.example.invalid/:_authToken=${NPM_TOKEN}\n');
  git('add', '.npmrc');
  assert.equal(commit().status, 0);
});

test('the allowed example digest is exact: another value on the same page is blocked', (t) => {
  const { write, git, install, commit } = setup(t, 'sha1');
  assert.equal(install(), 0);
  const page = 'content/docs/runtime/records.mdx';
  const known = '63f92501c20b361ab0aba3fdfa60ec8c568ba5a0f94b125bef1af66b99644599';
  write(page, JSON.stringify({ key: known }, null, 2));
  git('add', '.');
  assert.equal(commit().status, 0);
  const fake = randomBytes(32).toString('hex');
  write(page, JSON.stringify({ key: fake }, null, 2));
  git('add', page);
  const blocked = commit();
  assert.notEqual(blocked.status, 0);
  assert.match(blocked.stderr, /generic-api-key/);
  assert.ok(!blocked.stderr.includes(fake));
});

test('a missing scanner fails closed', (t) => {
  const { git, install, cwd, commit } = setup(t, 'sha256');
  assert.equal(install(), 0);
  git('add', '.');
  const bin = join(cwd, 'bin');
  mkdirSync(bin);
  symlinkSync(process.execPath, join(bin, 'node'));
  const gitPath = spawnSync('sh', ['-c', 'command -v git'], { encoding: 'utf8' }).stdout.trim();
  symlinkSync(gitPath, join(bin, 'git'));
  const r = commit(bin);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /Gitleaks could not complete/);
});

test('hook installation preserves other hook setups', (t) => {
  const { write, git, install } = setup(t, 'sha1');
  write('.git/hooks/pre-commit', '#!/bin/sh\nexit 0\n');
  assert.equal(install(), 1);
  git('config', 'core.hooksPath', 'custom');
  assert.equal(install(), 1);
  assert.equal(git('config', 'core.hooksPath'), 'custom');
});
