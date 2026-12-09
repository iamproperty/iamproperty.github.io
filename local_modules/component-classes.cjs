const fs = require('node:fs');
const path = require('node:path');
const { fileURLToPath } = require('node:url');
const postcss = require('postcss');
const selectorParser = require('postcss-selector-parser');
const sass = require('sass');

// These classes reflect control state or are added by the component at runtime.
const stateClasses = new Set([
  'active',
  'animating',
  'branch-selector-inline',
  'card',
  'chart',
  'chart--no-scale',
  'chart-colour--wraning',
  'closed',
  'current',
  'd-none',
  'error',
  'filled',
  'hasLink',
  'hasBadge',
  'hasBtn',
  'hasCard',
  'hasInputSm',
  'hasSpinner',
  'hasTag',
  'has-breadcrumbs',
  'has-empty-input',
  'has-label',
  'has-panel',
  'has-parent-dialog',
  'has-secondary',
  'has-toolbox',
  'has-value',
  'hover',
  'inview',
  'js-force-show-datalist',
  'js-show-datalist',
  'loading',
  'notification--dismissable',
  'open',
  'open-results',
  'open-secondary',
  'prevent-hover',
  'search-open',
  'searched',
  'selected',
  'show',
  'show-all',
  'show-icon',
  'show-overseas',
  'show-welsh',
  'table--loading',
  'was-validated',
]);

const tableComponents = ['table', 'table-advanced', 'table-ajax', 'table-basic', 'table-data'];

function compounds(selector) {
  const result = [[]];
  for (const node of selector.nodes) {
    if (node.type === 'combinator') result.push([]);
    else result.at(-1).push(node);
  }
  return result;
}

function alternatives(nodes) {
  return nodes.reduce(
    (variants, node) => {
      if (node.type === 'pseudo' && [':is', ':where', ':host'].includes(node.value) && node.nodes?.length) {
        const branches = node.nodes.flatMap((selector) => alternatives(compounds(selector).at(-1)));
        const host = node.value === ':host' ? [node] : [];
        return variants.flatMap((variant) => branches.map((branch) => [...variant, ...host, ...branch]));
      }
      return variants.map((variant) => [...variant, node]);
    },
    [[]]
  );
}

function getClassName(node) {
  if (node.type === 'class' && isComponentClass(node.value)) return node.value;
  if (
    node.type === 'attribute' &&
    node.attribute === 'class' &&
    ['*=', '^='].includes(node.operator) &&
    /^[\w-]+-$/.test(node.value)
  ) {
    return `${node.value}*`;
  }
  return undefined;
}

function isComponentClass(name) {
  return Boolean(
    name && !stateClasses.has(name) && !name.startsWith('iam-') && !['table--component', 'tabs'].includes(name)
  );
}

function collectComponentClasses(sassRoot, componentSources) {
  const components = [...componentSources.keys()];
  const tags = new Map(components.map((component) => [`iam-${component}`, component]));
  const classes = new Map(components.map((component) => [component, new Set()]));
  const loadedGlobalFiles = new Set();
  const stylesheets = new Map();
  const componentStyles = path.join(sassRoot, 'components');

  function scan(file, shadowComponent) {
    // Temporary CLI fixtures and consumers can supply only their component Sass files.
    if (!fs.existsSync(file)) return;
    if (!stylesheets.has(file)) {
      const { css, loadedUrls } = sass.compile(file, { logger: sass.Logger.silent });
      stylesheets.set(file, { stylesheet: postcss.parse(css), loadedUrls });
    }
    const { stylesheet, loadedUrls } = stylesheets.get(file);
    if (!shadowComponent) loadedUrls.forEach((url) => loadedGlobalFiles.add(fileURLToPath(url)));
    stylesheet.walkRules((rule) => {
      if (!/:host|iam-|\.table--component|\.tabs\b/.test(rule.selector)) return;
      for (const selector of selectorParser().astSync(rule.selector).nodes) {
        for (const compound of compounds(selector)) {
          for (const nodes of alternatives(compound)) {
            const targets = new Set();
            for (const node of nodes) {
              if (node.type === 'pseudo' && node.value === ':host' && shadowComponent) targets.add(shadowComponent);
              if (node.type === 'tag' && tags.has(node.value)) targets.add(tags.get(node.value));
              if (node.type === 'class' && tags.has(node.value)) targets.add(tags.get(node.value));
              if (node.type === 'class' && node.value === 'table--component') {
                for (const table of tableComponents) if (classes.has(table)) targets.add(table);
              }
              if (node.type === 'class' && node.value === 'tabs' && shadowComponent === 'tabs') targets.add('tabs');
            }
            if (!targets.size) continue;
            const names = nodes.map(getClassName).filter(Boolean);
            for (const target of targets) for (const name of names) classes.get(target).add(name);
          }
        }
      }
    });
  }

  scan(path.join(sassRoot, 'main.scss'));
  if (!fs.existsSync(componentStyles)) return classes;
  for (const file of fs.readdirSync(componentStyles)) {
    const filename = path.join(componentStyles, file);
    if (/\.(global|preload|config)\.(scss|css)$/.test(file) && !loadedGlobalFiles.has(filename)) scan(filename);
  }
  for (const [component, source] of componentSources) {
    const filenames = new Set([component, `${component}.component`]);
    for (const [, sheet] of source.matchAll(/css\/components\/([\w.-]+)\.css/g)) filenames.add(sheet);
    for (const name of filenames) {
      if (/\.(global|preload|config)$/.test(name)) continue;
      for (const suffix of ['.scss', '.css']) scan(path.join(componentStyles, `${name}${suffix}`), component);
    }
  }

  return classes;
}

module.exports = { collectComponentClasses, isComponentClass };
