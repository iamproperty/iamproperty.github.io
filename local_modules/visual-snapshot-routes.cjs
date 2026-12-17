const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const { parse } = require('vue/compiler-sfc');

const componentName = (name) => name.replace(/^iam-/, '').replace(/([a-z\d])([A-Z])/g, '$1-$2').toLowerCase();

function routeField(route, name) {
  return route.properties.find((property) => ts.isPropertyAssignment(property) && property.name.text === name)?.initializer;
}

function* routesFrom(array, parent = '') {
  for (const route of array.elements) {
    if (!ts.isObjectLiteralExpression(route)) continue;
    const segment = routeField(route, 'path');
    if (!segment || !ts.isStringLiteralLike(segment)) continue;
    const url = segment.text.startsWith('/') ? segment.text : `${parent.replace(/\/$/, '')}/${segment.text}`;
    const routePath = url.replace(/\/$/, '') || '/';
    const loader = routeField(route, 'component');
    if (loader && ts.isArrowFunction(loader) && ts.isCallExpression(loader.body)) {
      const [argument] = loader.body.arguments;
      if (loader.body.expression.kind === ts.SyntaxKind.ImportKeyword && argument && ts.isStringLiteralLike(argument)) {
        if (argument.text.startsWith('./views/') && argument.text.endsWith('.vue')) {
          yield { route: routePath, file: `docs/${argument.text.slice(2)}` };
        }
      }
    }
    const children = routeField(route, 'children');
    if (children && ts.isArrayLiteralExpression(children)) yield* routesFrom(children, routePath);
  }
}

function componentsOnPage(filename, components) {
  const { descriptor } = parse(fs.readFileSync(filename, 'utf8'), { filename });
  const declared = new Set();
  const examples = new Set();
  function visit(node, visualExample = false) {
    const attribute = (name) => node.props?.find((prop) => prop.name === name)?.value?.content;
    if (node.tag === 'Integration') {
      const component = attribute('component');
      if (component) declared.add(componentName(component));
    } else if (node.tag === 'TableIntegration') {
      declared.add(componentName(attribute('componentType') || 'table'));
    }

    const inExample = visualExample || (attribute('class') || '').split(/\s+/).includes('visualtest');
    if (inExample && /^(iam-|[A-Z])/.test(node.tag || '')) {
      examples.add(componentName(node.tag));
    }
    for (const child of node.children ?? []) visit(child, inExample);
  }
  if (descriptor.template?.ast) visit(descriptor.template.ast);
  const documented = [...declared].filter((name) => components.has(name));
  return { documented, examples: [...examples].filter((name) => components.has(name)) };
}

function discoverSnapshotPages(root, components) {
  const source = ts.createSourceFile('routes.ts', fs.readFileSync(path.join(root, 'docs/routes.ts'), 'utf8'), ts.ScriptTarget.Latest);
  const declaration = source.statements.filter(ts.isVariableStatement)
    .flatMap((statement) => statement.declarationList.declarations)
    .find(({ name }) => ts.isIdentifier(name) && name.text === 'routes');
  if (!declaration?.initializer || !ts.isArrayLiteralExpression(declaration.initializer)) {
    throw new Error('Could not find the routes array in docs/routes.ts.');
  }

  const pages = new Map();
  const files = new Map();
  for (const page of routesFrom(declaration.initializer)) {
    if (page.route.includes(':')) continue;
    if (!files.has(page.file)) files.set(page.file, componentsOnPage(path.join(root, page.file), components));
    const { documented, examples } = files.get(page.file);
    // Keep implicit matching on docs pages. Standalone pages can opt in with an Integration declaration.
    const names = documented.length || /^\/(examples|prototypes|standalone)\b/.test(page.route) ? documented : examples;
    for (const name of names) {
      if (!pages.has(name)) pages.set(name, []);
      pages.get(name).push(page);
    }
  }
  return pages;
}

module.exports = { componentName, discoverSnapshotPages };
