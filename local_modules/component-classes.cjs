/**
 * Finds class variants that apply to component hosts. Sass is compiled in memory so the
 * selector walker sees the final selectors after nesting, mixins and imports are resolved.
 */
const fs = require('node:fs');
const path = require('node:path');
const { fileURLToPath } = require('node:url');
const postcss = require('postcss');
const selectorParser = require('postcss-selector-parser');
const sass = require('sass');
const { createVariableScanner } = require('./component-css-variables.cjs');

// Keep internal state classes out of the public reference even if they match the host.
// Add to this list when a new state class is detected as a public variant.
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

// These table hosts use the shared .table--component selector for some variants.
const tableComponents = ['table', 'table-advanced', 'table-ajax', 'table-basic', 'table-data'];

function compounds(selector) {
  // A combinator separates elements. In iam-card.featured .title, only featured
  // is on the card, so the two sets of selectors must be evaluated separately.
  const result = [[]];
  for (const node of selector.nodes) {
    if (node.type === 'combinator') result.push([]);
    else result.at(-1).push(node);
  }
  return result;
}

function alternatives(nodes) {
  // Expand positive alternatives such as :host(:is(.compact, .wide)) into separate candidates.
  // Keep :host as the element marker and leave :not() and :has() arguments untouched.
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
    // Represent selectors such as [class*='colour-'] as a class family in the reference.
    return `${node.value}*`;
  }
  return undefined;
}

function isComponentClass(name) {
  return Boolean(
    name && !stateClasses.has(name) && !name.startsWith('iam-') && !['table--component', 'tabs'].includes(name)
  );
}

function collectComponentStyles(sassRoot, componentSources) {
  const components = [...componentSources.keys()];
  const tags = new Map(components.map((component) => [`iam-${component}`, component]));
  const classes = new Map(components.map((component) => [component, new Set()]));
  const loadedGlobalFiles = new Set();
  const stylesheets = new Map();
  const componentStyles = path.join(sassRoot, 'components');
  const variableScanner = createVariableScanner(components);

  function scan(file, shadowComponent) {
    // Stylesheets are optional. Cache the compiled CSS because several components share files.
    if (!fs.existsSync(file)) return;
    if (!stylesheets.has(file)) {
      const { css, loadedUrls } = sass.compile(file, { logger: sass.Logger.silent });
      stylesheets.set(file, { stylesheet: postcss.parse(css), loadedUrls });
    }
    const { stylesheet, loadedUrls } = stylesheets.get(file);
    if (!shadowComponent) loadedUrls.forEach((url) => loadedGlobalFiles.add(fileURLToPath(url)));
    stylesheet.walkRules((rule) => {
      if (!shadowComponent) variableScanner.scanGlobalDefaults(rule);
      const targetsForVariables = new Map(shadowComponent ? [[shadowComponent, false]] : []);
      const selectors = /:host|iam-|\.table--component|\.tabs\b/.test(rule.selector)
        ? selectorParser().astSync(rule.selector).nodes
        : [];
      for (const selector of selectors) {
        const selectorCompounds = compounds(selector);
        for (const [index, compound] of selectorCompounds.entries()) {
          for (const nodes of alternatives(compound)) {
            // Recognise the shadow host, custom-element tag, and the repo's host class aliases.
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
            for (const target of targets) {
              for (const name of names) classes.get(target).add(name);
              const isHost =
                index === selectorCompounds.length - 1 &&
                !nodes.some((node) => node.type === 'pseudo' && node.value.startsWith('::'));
              targetsForVariables.set(target, isHost || targetsForVariables.get(target));
            }
          }
        }
      }
      for (const [target, isHost] of targetsForVariables) variableScanner.scan(rule, target, isHost);
    });
  }

  // Start with the global bundle, then check standalone global sheets it did not already load.
  scan(path.join(sassRoot, 'main.scss'));
  if (!fs.existsSync(componentStyles)) return { classes, variables: variableScanner.variables() };
  for (const file of fs.readdirSync(componentStyles)) {
    const filename = path.join(componentStyles, file);
    if (/\.(global|preload|config)\.(scss|css)$/.test(file) && !loadedGlobalFiles.has(filename)) scan(filename);
  }
  // Pass the owning component for shadow styles so :host has a concrete target. Include
  // stylesheets referenced in the component source, which can have a different filename.
  for (const [component, source] of componentSources) {
    const filenames = new Set([component, `${component}.component`]);
    for (const [, sheet] of source.matchAll(/css\/components\/([\w.-]+)\.css/g)) filenames.add(sheet);
    for (const name of filenames) {
      if (/\.(global|preload|config)$/.test(name)) continue;
      for (const suffix of ['.scss', '.css']) scan(path.join(componentStyles, `${name}${suffix}`), component);
    }
  }

  return { classes, variables: variableScanner.variables() };
}

module.exports = { collectComponentStyles, isComponentClass };
