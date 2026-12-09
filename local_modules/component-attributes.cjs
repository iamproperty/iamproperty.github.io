const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const prettier = require('prettier');
const { collectComponentClasses, isComponentClass } = require('./component-classes.cjs');
const { collectComponentParts } = require('./component-parts.cjs');

const componentRoot = path.resolve(__dirname, '../assets/ts/components');
const begin = '  // BEGIN GENERATED ATTRIBUTES';
const end = '  // END GENERATED ATTRIBUTES';
const readMethods = new Set(['getAttribute', 'hasAttribute', 'getAttributeNode']);

function unwrap(node) {
  while (
    node &&
    (ts.isAsExpression(node) ||
      ts.isParenthesizedExpression(node) ||
      ts.isNonNullExpression(node) ||
      ts.isSatisfiesExpression(node))
  ) {
    node = node.expression;
  }
  return node;
}

function propertyName(node) {
  return node && (ts.isIdentifier(node) || ts.isStringLiteralLike(node)) ? node.text : undefined;
}

function isPropertyRead(node) {
  const parent = node.parent;
  return (
    !ts.isDeleteExpression(parent) &&
    !(ts.isBinaryExpression(parent) && parent.left === node && parent.operatorToken.kind === ts.SyntaxKind.EqualsToken)
  );
}

function collectAttributes(source, checker, classes) {
  const attributes = new Map();
  const scanned = new Map();

  function record(name, kind) {
    if (!name || !/^[a-z][a-z\d_.:-]*$/i.test(name)) return;
    if (!attributes.has(name)) attributes.set(name, new Set());
    attributes.get(name).add(kind);
  }

  function declarations(node) {
    let symbol = node && checker.getSymbolAtLocation(node);
    if (symbol && symbol.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
    return symbol?.declarations ?? [];
  }

  function literal(node, parameterValues) {
    const value = unwrap(node);
    if (!value) return undefined;
    if (ts.isStringLiteralLike(value)) return value.text;
    if (!ts.isIdentifier(value)) return undefined;
    const [declaration] = declarations(value);
    if (parameterValues?.has(declaration)) return parameterValues.get(declaration);
    const initializer = declaration && ts.isVariableDeclaration(declaration) && unwrap(declaration.initializer);
    return initializer && ts.isStringLiteralLike(initializer) ? initializer.text : undefined;
  }

  function scan(declaration, hostPositions = [], thisIsHost = false, argumentValues = []) {
    if (!declaration.body) return;
    const key = JSON.stringify([thisIsHost, hostPositions, argumentValues]);
    if (!scanned.has(declaration)) scanned.set(declaration, new Set());
    if (scanned.get(declaration).has(key)) return;
    scanned.get(declaration).add(key);

    const aliases = new Set(hostPositions.map((index) => declaration.parameters[index]?.name).filter(Boolean));
    const parameterValues = new Map(
      declaration.parameters.map((parameter, index) => [parameter, argumentValues[index]])
    );
    const isHost = (node) => {
      const receiver = unwrap(node);
      return (
        receiver &&
        ((thisIsHost && receiver.kind === ts.SyntaxKind.ThisKeyword) ||
          (ts.isIdentifier(receiver) && declarations(receiver).some((entry) => aliases.has(entry.name))))
      );
    };

    function visit(node) {
      if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && isHost(node.initializer))
        aliases.add(node.name);

      if (ts.isCallExpression(node)) {
        const callee = node.expression;
        if (ts.isPropertyAccessExpression(callee)) {
          if (readMethods.has(callee.name.text) && isHost(callee.expression)) {
            record(
              literal(node.arguments[0], parameterValues),
              callee.name.text === 'hasAttribute' ? 'presence' : 'value'
            );
          }
          const receiver = unwrap(callee.expression);
          if (
            callee.name.text === 'contains' &&
            ts.isPropertyAccessExpression(receiver) &&
            receiver.name.text === 'classList' &&
            isHost(receiver.expression)
          ) {
            const name = literal(node.arguments[0], parameterValues);
            if (name?.includes('--') && isComponentClass(name)) classes.add(name);
          }
        }
        const positions = node.arguments.flatMap((argument, index) => (isHost(argument) ? [index] : []));
        if (positions.length && ts.isIdentifier(callee)) {
          for (const target of declarations(callee)) {
            const fn = ts.isVariableDeclaration(target) ? unwrap(target.initializer) : target;
            if (fn && (ts.isFunctionDeclaration(fn) || ts.isFunctionExpression(fn) || ts.isArrowFunction(fn))) {
              scan(
                fn,
                positions,
                false,
                node.arguments.map((argument) => literal(argument, parameterValues))
              );
            }
          }
        }
      }

      if (ts.isPropertyAccessExpression(node) || ts.isElementAccessExpression(node)) {
        const receiver = unwrap(node.expression);
        if (
          ts.isPropertyAccessExpression(receiver) &&
          receiver.name.text === 'dataset' &&
          isHost(receiver.expression) &&
          isPropertyRead(node)
        ) {
          const key = ts.isPropertyAccessExpression(node)
            ? node.name.text
            : literal(node.argumentExpression, parameterValues);
          if (key) record(`data-${key.replace(/[A-Z]/g, (character) => `-${character.toLowerCase()}`)}`, 'value');
        }
      }
      ts.forEachChild(node, visit);
    }

    visit(declaration.body);
  }

  for (const statement of source.statements.filter(ts.isClassDeclaration)) {
    for (const member of statement.members) {
      if (propertyName(member.name) === 'observedAttributes') {
        const values = ts.isGetAccessorDeclaration(member)
          ? (member.body?.statements.filter(ts.isReturnStatement).map((statement) => statement.expression) ?? [])
          : [member.initializer];
        for (const value of values.map(unwrap).filter((value) => value && ts.isArrayLiteralExpression(value))) {
          for (const element of value.elements) record(literal(element), 'observed');
        }
      } else if (!member.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.StaticKeyword)) {
        scan(member, [], true);
      }
    }
  }

  return attributes;
}

function readReferenceArray(source, filename, exportName, optional = false) {
  const parsed = ts.createSourceFile(filename, source, ts.ScriptTarget.Latest, true);
  const declaration = parsed.statements
    .filter(ts.isVariableStatement)
    .flatMap((statement) => statement.declarationList.declarations)
    .find((statement) => propertyName(statement.name) === exportName);
  if (!declaration && optional) return undefined;
  const array = unwrap(declaration?.initializer);
  if (parsed.parseDiagnostics.length || !array || !ts.isArrayLiteralExpression(array)) {
    throw new Error(`Expected a literal ${exportName} array in ${path.relative(process.cwd(), filename)}`);
  }
  return array;
}

function attributeProperty(entry, name) {
  if (!ts.isObjectLiteralExpression(entry)) return undefined;
  return entry.properties.find((property) => ts.isPropertyAssignment(property) && propertyName(property.name) === name);
}

function formatStyleEntries(names, existing) {
  const existingEntries = new Map();
  if (existing && ts.isArrayLiteralExpression(existing)) {
    for (const entry of existing.elements) {
      const name = attributeProperty(entry, 'name')?.initializer;
      if (name && ts.isStringLiteralLike(name)) existingEntries.set(name.text, entry.getText());
    }
  }

  const entries = [...names]
    .sort((a, b) => a.localeCompare(b))
    .map((name) => {
      return existingEntries.get(name) ?? JSON.stringify({ name, description: '' });
    });
  return `[${entries.join(',\n')}]`;
}

async function updateClassAttribute(source, filename, exportName, classes, formatOptions) {
  const array = readReferenceArray(source, filename, exportName);
  const entry = array.elements.find((element) => {
    const name = attributeProperty(element, 'name')?.initializer;
    return name && ts.isStringLiteralLike(name) && name.text === 'class';
  });
  const existingClasses = entry && attributeProperty(entry, 'classes')?.initializer;
  const values = formatStyleEntries(classes, existingClasses);
  let entrySource = `{
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: ${values},
  }`;

  if (entry) {
    const entryStart = entry.getStart();
    entrySource = existingClasses
      ? source.slice(entryStart, existingClasses.getStart()) + values + source.slice(existingClasses.end, entry.end)
      : source
          .slice(entryStart, entry.end - 1)
          .trimEnd()
          .replace(/,?$/, ',') + `\n    classes: ${values},\n  }`;
  }

  const formatted = await prettier.format(`const rows = [\n${entrySource},\n];`, {
    ...formatOptions,
    parser: 'typescript',
    endOfLine: 'lf',
  });
  const row = formatted.split('\n').slice(1, -2).join('\n');
  if (entry) return source.slice(0, entry.getStart()) + row.trimStart().slice(0, -1) + source.slice(entry.end);

  const openingBracket = array.getStart() + 1;
  const rest = source.slice(openingBracket).replace(/^\s*/, '');
  return source.slice(0, openingBracket) + '\n' + row + '\n' + (rest.startsWith(']') ? '' : '  ') + rest;
}

async function updateReference(original, filename, exportName, attributes, classes, formatOptions) {
  const newline = original?.includes('\r\n') ? '\r\n' : '\n';
  const source =
    original?.replaceAll('\r\n', '\n') ??
    `/** Attribute reference for this component. Review inferred entries before using them as API documentation. */\nexport const ${exportName} = [\n] as const;\n`;
  const start = source.indexOf(`\n${begin}\n`);
  const finish = source.indexOf(`\n${end}\n`);
  if ((start === -1) !== (finish === -1) || (start !== -1 && finish < start)) {
    throw new Error(`Invalid generated block in ${path.relative(process.cwd(), filename)}`);
  }
  const manualSource = start === -1 ? source : source.slice(0, start) + source.slice(finish + end.length + 1);
  const manual = await updateClassAttribute(manualSource, filename, exportName, classes, formatOptions);
  const array = readReferenceArray(manual, filename, exportName);
  const curated = new Set(
    array.elements
      .filter(ts.isObjectLiteralExpression)
      .flatMap((entry) =>
        entry.properties
          .filter(ts.isPropertyAssignment)
          .flatMap((property) =>
            propertyName(property.name) === 'name' && ts.isStringLiteralLike(property.initializer)
              ? [property.initializer.text]
              : []
          )
      )
  );

  const generated = [...attributes]
    .filter(([name]) => !curated.has(name))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, kinds]) => ({
      name,
      type: kinds.size === 1 && kinds.has('presence') ? 'Presence' : 'String',
      description: '',
      ...(kinds.has('observed') ? { onChange: 'Observed by the component.' } : {}),
    }));

  if (!generated.length) {
    if (!original) return manual.replace('[\n]', '[]');
    return manual.replaceAll('\n', newline);
  }

  const formatted = await prettier.format(
    `const rows = [\n${generated.map((entry) => `${JSON.stringify(entry, null, 2)},`).join('\n')}\n];`,
    {
      ...formatOptions,
      parser: 'typescript',
      endOfLine: 'lf',
    }
  );
  const rows = formatted.split('\n').slice(1, -2).join('\n');
  const closingBracket = array.end - 1;
  const last = array.elements.at(-1);
  const commaPosition = last && !array.elements.hasTrailingComma ? last.end : closingBracket;
  const separator = commaPosition === closingBracket ? '' : ',';
  const prefix = manual.slice(0, commaPosition) + separator + manual.slice(commaPosition, closingBracket);
  const result = prefix.trimEnd() + `\n${begin}\n${rows}\n${end}\n` + manual.slice(closingBracket);
  return result.replaceAll('\n', newline);
}

async function updatePartsReference(source, filename, exportName, parts, formatOptions) {
  const existing = readReferenceArray(source, filename, exportName, true);
  if (!existing && !parts.size) return source;

  const newline = source.includes('\r\n') ? '\r\n' : '\n';
  const values = formatStyleEntries(parts, existing);
  const formatted = await prettier.format(`export const ${exportName} = ${values} as const;`, {
    ...formatOptions,
    parser: 'typescript',
    endOfLine: 'lf',
  });
  if (!existing) return source.trimEnd() + newline + newline + formatted.replaceAll('\n', newline);

  const array = readReferenceArray(formatted, filename, exportName);
  return source.slice(0, existing.getStart()) + array.getText().replaceAll('\n', newline) + source.slice(existing.end);
}

async function main() {
  const check = process.argv.includes('--check');
  const files = ts.sys.readDirectory(componentRoot, ['.ts'], undefined, ['**/*.component.ts']).sort();
  const program = ts.createProgram(files, { noLib: true, types: [], moduleResolution: ts.ModuleResolutionKind.Node10 });
  const components = new Map(
    files.map((file) => [path.basename(file, '.component.ts'), program.getSourceFile(file).text])
  );
  const classes = collectComponentClasses(path.resolve(__dirname, '../assets/sass'), components);
  const checker = program.getTypeChecker();
  const formatOptions = await prettier.resolveConfig(path.resolve(__dirname, '../package.json'));
  const updates = [];

  for (const file of files) {
    const component = path.basename(file, '.component.ts');
    const filename = path.join(path.dirname(file), `${component}.attributes.ts`);
    const exportName = component.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
    const original = fs.existsSync(filename) ? fs.readFileSync(filename, 'utf8') : undefined;
    const componentClasses = classes.get(component);
    const source = program.getSourceFile(file);
    const attributes = collectAttributes(source, checker, componentClasses);
    const parts = collectComponentParts(source, checker);
    const reference = await updateReference(
      original,
      filename,
      `${exportName}Attributes`,
      attributes,
      componentClasses,
      formatOptions
    );
    const updated = await updatePartsReference(reference, filename, `${exportName}Parts`, parts, formatOptions);
    if (updated !== original) updates.push({ filename, updated });
  }

  if (!check) {
    for (const { filename, updated } of updates) fs.writeFileSync(filename, updated);
  } else if (updates.length) {
    for (const { filename } of updates) console.log(path.relative(process.cwd(), filename));
    process.exitCode = 1;
  }

  console.log(
    `Scanned ${files.length} components. ${updates.length} attribute files ${check ? 'need updates' : 'updated'}.`
  );
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
