/**
 * Refreshes the reference exports in each component's adjacent .attributes.ts file.
 * gen:attributes refreshes the full reference. Focused commands refresh slots, events or CSS variables.
 * Detection lives in collectAttributes and the two scanner modules. The update functions merge
 * those findings with the existing TypeScript so hand-written guidance can stay in the reference.
 */
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const prettier = require('prettier');
const { collectComponentStyles, isComponentClass } = require('./component-classes.cjs');
const { collectComponentEvents } = require('./component-events.cjs');
const { collectShadowReferences } = require('./component-shadow.cjs');

const componentRoot = path.resolve(__dirname, '../assets/ts/components');
const begin = '  // BEGIN GENERATED ATTRIBUTES';
const end = '  // END GENERATED ATTRIBUTES';
// Extend this list to recognise another method that reads an attribute from the component host.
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
  // Keep every kind of use. A name used only with hasAttribute is a presence flag.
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
    // Resolve simple constants and literal arguments carried into a shared helper.
    const [declaration] = declarations(value);
    if (parameterValues?.has(declaration)) return parameterValues.get(declaration);
    const initializer = declaration && ts.isVariableDeclaration(declaration) && unwrap(declaration.initializer);
    return initializer && ts.isStringLiteralLike(initializer) ? initializer.text : undefined;
  }

  function scan(declaration, hostPositions = [], thisIsHost = false, argumentValues = []) {
    if (!declaration.body) return;
    // A helper can be reused with different host arguments or attribute names. Track each
    // combination so recursive calls terminate while separate uses remain discoverable.
    const key = JSON.stringify([thisIsHost, hostPositions, argumentValues]);
    if (!scanned.has(declaration)) scanned.set(declaration, new Set());
    if (scanned.get(declaration).has(key)) return;
    scanned.get(declaration).add(key);

    // Follow reads on the custom element, including aliases such as const host = this.
    // Only reads on the host contribute to this component's API.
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
          // Behavioural variants such as accordion--keep-open can be used only in TypeScript.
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
        // Follow named helpers that receive the host. This also resolves imported functions.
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

      // Map reads such as host.dataset.pageSize back to the HTML name data-page-size.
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
      // Read literal observedAttributes lists in either a static getter or a field.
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

// Parse the export without executing the reference file. Array positions let writers patch only
// the generated content and leave adjacent exports and hand-written rows in place.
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

function formatReferenceEntries(names, existing, preserveManual = false) {
  // Carry the full existing object forward for each matching name, including its description.
  // Slots and events can opt into manual entries for names that need runtime context.
  const existingEntries = new Map();
  const allNames = new Set(names);
  if (existing && ts.isArrayLiteralExpression(existing)) {
    for (const entry of existing.elements) {
      const name = attributeProperty(entry, 'name')?.initializer;
      if (name && ts.isStringLiteralLike(name)) {
        existingEntries.set(name.text, entry.getText());
        if (preserveManual && attributeProperty(entry, 'manual')?.initializer.kind === ts.SyntaxKind.TrueKeyword) {
          allNames.add(name.text);
        }
      }
    }
  }

  const entries = [...allNames]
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
  const values = formatReferenceEntries(classes, existingClasses);
  let entrySource = `{
    name: 'class',
    type: 'String',
    description: 'Modify the visual look of the component.',
    classes: ${values},
  }`;

  if (entry) {
    // Update the list of class variants inside the class row while retaining the row's wording.
    const entryStart = entry.getStart();
    entrySource = existingClasses
      ? source.slice(entryStart, existingClasses.getStart()) + values + source.slice(existingClasses.end, entry.end)
      : source
          .slice(entryStart, entry.end - 1)
          .trimEnd()
          .replace(/,?$/, ',') + `\n    classes: ${values},\n  }`;
  }

  // Format the row in a temporary array so it gets the same indentation as the reference.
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
  const existing = original?.replaceAll('\r\n', '\n') ?? '';
  const source = readReferenceArray(existing, filename, exportName, true)
    ? existing
    : `/** Attribute reference for this component. Review inferred entries before using them as API documentation. */\nexport const ${exportName} = [\n] as const;\n${existing ? '\n' + existing : ''}`;
  // Remove the previous generated block before collecting hand-written names. An entry moved
  // outside the markers takes precedence over a newly inferred entry with the same name.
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

async function updateNamedReference(source, filename, exportName, names, formatOptions, preserveManual = false) {
  const existing = readReferenceArray(source, filename, exportName, true);
  if (!existing && !names.size) return source;

  const newline = source.includes('\r\n') ? '\r\n' : '\n';
  const values = formatReferenceEntries(names, existing, preserveManual);
  const formatted = await prettier.format(`export const ${exportName} = ${values} as const;`, {
    ...formatOptions,
    parser: 'typescript',
    endOfLine: 'lf',
  });
  if (!existing) {
    const declaration = formatted.replaceAll('\n', newline);
    return source.trimEnd() ? source.trimEnd() + newline + newline + declaration : declaration;
  }

  // For a parts or slots export that already exists, replace only its array value.
  const array = readReferenceArray(formatted, filename, exportName);
  return source.slice(0, existing.getStart()) + array.getText().replaceAll('\n', newline) + source.slice(existing.end);
}

async function main() {
  const check = process.argv.includes('--check');
  const slotsOnly = process.argv.includes('--slots-only');
  const eventsOnly = process.argv.includes('--events-only');
  const variablesOnly = process.argv.includes('--css-variables-only');
  const fullReference = !slotsOnly && !eventsOnly && !variablesOnly;
  const files = ts.sys.readDirectory(componentRoot, ['.ts'], undefined, ['**/*.component.ts']).sort();
  const program = ts.createProgram(files, { noLib: true, types: [], moduleResolution: ts.ModuleResolutionKind.Node10 });
  // Slot and event discovery use TypeScript directly, so focused runs can skip Sass.
  const styles =
    fullReference || variablesOnly
      ? collectComponentStyles(
          path.resolve(__dirname, '../assets/sass'),
          new Map(files.map((file) => [path.basename(file, '.component.ts'), program.getSourceFile(file).text]))
        )
      : undefined;
  const checker = program.getTypeChecker();
  const formatOptions = await prettier.resolveConfig(path.resolve(__dirname, '../package.json'));
  const updates = [];

  for (const file of files) {
    const component = path.basename(file, '.component.ts');
    const filename = path.join(path.dirname(file), `${component}.attributes.ts`);
    const exportName = component.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
    const original = fs.existsSync(filename) ? fs.readFileSync(filename, 'utf8') : undefined;
    const source = program.getSourceFile(file);
    let reference = original ?? '';
    if (fullReference) {
      const componentClasses = styles.classes.get(component);
      const attributes = collectAttributes(source, checker, componentClasses);
      reference = await updateReference(
        original,
        filename,
        `${exportName}Attributes`,
        attributes,
        componentClasses,
        formatOptions
      );
    }
    if (fullReference || slotsOnly) {
      const { parts, slots } = collectShadowReferences(source, checker);
      if (fullReference) {
        reference = await updateNamedReference(reference, filename, `${exportName}Parts`, parts, formatOptions);
      }
      reference = await updateNamedReference(reference, filename, `${exportName}Slots`, slots, formatOptions, true);
    }
    if (fullReference || eventsOnly) {
      const events = collectComponentEvents(source, checker);
      reference = await updateNamedReference(reference, filename, `${exportName}Events`, events, formatOptions, true);
    }
    if (styles) {
      const variables = styles.variables.get(component);
      reference = await updateNamedReference(
        reference,
        filename,
        `${exportName}CssVariables`,
        variables,
        formatOptions,
        true
      );
    }
    if (reference !== (original ?? '')) updates.push({ filename, updated: reference });
  }

  // Collect every change before writing. Check mode reports the same changes without saving them.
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
