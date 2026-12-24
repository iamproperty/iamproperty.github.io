const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { parseArgs } = require('node:util');
const ts = require('typescript');
const { componentName, discoverSnapshotPages } = require('./visual-snapshot-routes.cjs');
const { openBrowser, openVisualPage } = require('./visual-snapshot-browser.cjs');

const root = path.resolve(__dirname, '..');
const components = new Set([
  ...require('../components.json'),
  ...fs.readdirSync(path.join(root, 'assets/ts/components'), { withFileTypes: true })
    .filter((entry) => entry.isDirectory()).map((entry) => entry.name),
]);
const readGit = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' });

function changedFiles(base) {
  const mergeBase = readGit('merge-base', '--', base, 'HEAD').trim();
  // Comparing with the working tree includes staged and unstaged work. Disabling rename detection keeps both paths.
  return new Set([
    ...readGit('diff', '--name-only', '--no-renames', '-z', mergeBase, '--').split('\0'),
    ...readGit('ls-files', '--others', '--exclude-standard', '-z').split('\0'),
  ].filter(Boolean));
}

function importsChanged(entry, changed) {
  const visited = new Set();
  const remaining = [entry];
  while (remaining.length) {
    const file = remaining.pop();
    if (visited.has(file)) continue;
    if (changed.has(file)) return true;
    visited.add(file);
    const absolute = path.join(root, file);
    if (!fs.existsSync(absolute)) continue;
    const { importedFiles } = ts.preProcessFile(fs.readFileSync(absolute, 'utf8'), true);
    for (const { fileName } of importedFiles) {
      if (!fileName.startsWith('.')) continue;
      const imported = path.posix.normalize(path.posix.join(path.posix.dirname(file), fileName.replace(/\.js$/, '')));
      if (imported.startsWith('assets/ts/')) remaining.push(imported.endsWith('.ts') ? imported : `${imported}.ts`);
    }
  }
  return false;
}

function affectedComponents(changed, pages) {
  const sharedDocs = ['docs/App.vue', 'docs/Standalone.vue', 'docs/routes.ts'];
  const affected = new Set();
  for (const file of changed) {
    if (sharedDocs.includes(file) || /^assets\/sass\/(?!components\/)/.test(file)) {
      return [...components].sort();
    }
    const web = file.match(/^assets\/ts\/components\/([^/]+)\/[^/]+\.component\.ts$/);
    const sass = file.match(/^assets\/sass\/components\/([^/.]+)\..*scss$/);
    const vue = file.match(/^src\/components\/([^/]+)\//);
    const vueName = vue && componentName(path.posix.basename(file, '.vue'));
    const name = web?.[1] ?? sass?.[1] ?? (components.has(vueName) ? vueName : vue && componentName(vue[1]));
    if (components.has(name)) affected.add(name);
  }
  const typescriptChanged = [...changed].some((file) => /^assets\/ts\/.*(?<!\.test)\.ts$/.test(file));
  for (const component of components) {
    if (pages.get(component)?.some(({ file }) => changed.has(file))) affected.add(component);
    if (typescriptChanged && importsChanged(`assets/ts/components/${component}/${component}.component.ts`, changed)) {
      affected.add(component);
    }
  }
  return [...affected].sort();
}

function snapshotTargets(selected, pages) {
  const targets = new Map();
  for (const component of selected) {
    for (const { route } of pages.get(component) ?? []) {
      if (!targets.has(route)) targets.set(route, []);
      targets.get(route).push(component);
    }
  }
  return [...targets].map(([route, components]) => ({ route, components }));
}

async function buildDocs(buildDirectory) {
  for (const script of ['compile', 'copy']) {
    execFileSync(process.execPath, [process.env.npm_execpath, 'run', script], { cwd: root, stdio: 'inherit' });
  }
  const { build } = await import('vite');
  await build({ root, build: { outDir: buildDirectory, emptyOutDir: false } });
}

function writeSummary(directory, report) {
  fs.writeFileSync(path.join(directory, 'report.json'), JSON.stringify(report, null, 2) + '\n');
  const summary = [
    '## Component snapshots',
    '',
    `Components selected: ${report.components.length}. PNGs saved: ${report.pages.reduce((count, page) => count + page.images.length, 0)}.`,
    ...report.unmapped.map((name) => `- \`${name}\`: no docs route mapped`),
    ...report.pages.map(({ route, images, error }) => `- \`${route}\`: ${error || (images.length ? `${images.length} PNGs` : 'no visible visual examples')}`),
    '',
  ].join('\n');
  fs.writeFileSync(path.join(directory, 'summary.md'), summary);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
  console.log(summary);
  console.log(`Report saved to ${directory}`);
}

function saveSnapshot(component, image, png, runDirectory) {
  const relative = `assets/ts/components/${component}/visual-snapshots/${image}`;
  const destination = path.join(root, relative);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.writeFileSync(destination, png);

  // Publish only this run's captures in the PR artifact, even when the repo already contains snapshots.
  if (process.env.GITHUB_ACTIONS === 'true') {
    const artifact = path.join(runDirectory, relative);
    fs.mkdirSync(path.dirname(artifact), { recursive: true });
    fs.copyFileSync(destination, artifact);
  }
  return relative;
}

async function main() {
  const { values } = parseArgs({ options: {
    base: { type: 'string', default: 'origin/develop' },
    component: { type: 'string', multiple: true },
    'docs-dir': { type: 'string' },
    url: { type: 'string' },
    list: { type: 'boolean' },
    help: { type: 'boolean' },
  } });
  if (values.help) {
    console.log('npm run snapshots -- [--base <branch-or-sha>] [--component <name> ...] [--url <running-docs-url> | --docs-dir <built-docs>] [--list]');
    return;
  }
  if (values.url && values['docs-dir']) throw new Error('Choose either --url or --docs-dir.');
  let docsUrl;
  if (values.url) {
    docsUrl = new URL(values.url);
    if (!['http:', 'https:'].includes(docsUrl.protocol)) throw new Error('--url must be an HTTP or HTTPS URL.');
    docsUrl.pathname = `${docsUrl.pathname.replace(/\/$/, '')}/`;
  }
  const pages = discoverSnapshotPages(root, components);
  const selected = values.component ? [...new Set(values.component)] : affectedComponents(changedFiles(values.base), pages);
  for (const name of selected) if (!components.has(name)) throw new Error(`Unknown component: ${name}`);
  const targets = snapshotTargets(selected, pages);
  const report = { components: selected, unmapped: selected.filter((name) => !pages.has(name)), pages: [] };
  if (values.list) {
    console.log(JSON.stringify({ ...report, pages: targets }, null, 2));
    return;
  }

  const outputRoot = path.join(root, '.visual-snapshots');
  fs.mkdirSync(outputRoot, { recursive: true });
  const output = fs.mkdtempSync(path.join(outputRoot, 'run-'));
  if (!targets.length) {
    writeSummary(output, report);
    return;
  }

  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'iam-visual-snapshots-'));
  let server;
  let browser;
  let failure;
  try {
    if (!docsUrl) {
      const buildDirectory = values['docs-dir'] ? path.resolve(values['docs-dir']) : path.join(temp, 'docs');
      if (!values['docs-dir']) await buildDocs(buildDirectory);
      if (!fs.existsSync(path.join(buildDirectory, 'index.html'))) throw new Error(`No built docs at ${buildDirectory}.`);

      const { preview } = await import('vite');
      server = await preview({ configFile: false, root, publicDir: false, build: { outDir: buildDirectory }, preview: { host: '127.0.0.1', port: 0 } });
      docsUrl = new URL(`http://127.0.0.1:${server.httpServer.address().port}`);
    }
    const profile = path.join(temp, 'chrome');
    fs.mkdirSync(profile);
    browser = await openBrowser(profile);
    for (const target of targets) {
      console.log(`Capturing ${target.route}`);
      const page = { ...target, images: [] };
      report.pages.push(page);
      try {
        const pageUrl = new URL(`${target.route.slice(1)}#visualtest`, docsUrl);
        const visualPage = await openVisualPage(browser, pageUrl.href);
        for (const index of visualPage.blocks) {
          const image = `${target.route.slice(1).replaceAll('/', '--')}--${index + 1}.png`;
          const png = await visualPage.capture(index);
          for (const component of target.components) {
            page.images.push(saveSnapshot(component, image, png, output));
          }
        }
      } catch (error) {
        page.error = error.message;
        process.exitCode = 1;
      }
    }
  } catch (error) {
    failure = error;
    throw error;
  } finally {
    writeSummary(output, report);
    try {
      await browser?.close();
      await server?.close();
    } finally {
      try {
        fs.rmSync(temp, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 });
      } catch (error) {
        if (!failure) throw error;
        console.error(`Could not remove temporary directory ${temp}: ${error.message}`);
      }
    }
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
