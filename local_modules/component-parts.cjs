const ts = require('typescript');

const partName = /^-?[a-z_][\w-]*$/i;

function collectComponentParts(source, checker) {
  const parts = new Set();
  const visited = new Set();
  let hasShadowRoot = false;

  function add(value) {
    for (const name of value.trim().split(/\s+/)) if (partName.test(name)) parts.add(name);
  }

  function addForwarded(value) {
    for (const entry of value.split(',')) {
      const names = entry.trim().split(/\s*:\s*/);
      if (names.length <= 2 && names.every((name) => partName.test(name))) add(names.at(-1));
    }
  }

  function readMarkup(value) {
    const markup = value.replace(/<!--[\s\S]*?-->/g, '');
    for (const [tag] of markup.matchAll(/<[a-z][\w:-]*(?=[\s/>])(?:[^"'<>]|"[^"]*"|'[^']*')*>/gi)) {
      for (const [, name, doubleQuoted, singleQuoted, unquoted] of tag.matchAll(
        /\s+([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g
      )) {
        const attribute = doubleQuoted ?? singleQuoted ?? unquoted;
        if (name === 'part' && attribute) add(attribute);
        if (name === 'exportparts' && attribute) addForwarded(attribute);
      }
    }
  }

  function visit(node) {
    if (visited.has(node)) return;
    visited.add(node);
    if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) return;

    if (ts.isStringLiteralLike(node)) readMarkup(node.text);
    if (ts.isTemplateExpression(node)) {
      readMarkup(node.head.text + node.templateSpans.map((span) => `~${span.literal.text}`).join(''));
    }

    if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression)) {
      const { expression: receiver, name } = node.expression;
      const [first, second] = node.arguments;
      if (name.text === 'attachShadow' && node.getSourceFile() === source) hasShadowRoot = true;
      if (
        name.text === 'setAttribute' &&
        first &&
        second &&
        ts.isStringLiteralLike(first) &&
        ts.isStringLiteralLike(second)
      ) {
        if (first.text === 'part') add(second.text);
        if (first.text === 'exportparts') addForwarded(second.text);
      }
      if (ts.isPropertyAccessExpression(receiver) && receiver.name.text === 'part') {
        const values = name.text === 'add' ? node.arguments : name.text === 'toggle' ? [first] : [];
        for (const value of values) if (value && ts.isStringLiteralLike(value)) add(value.text);
      }
    }

    if (ts.isIdentifier(node)) {
      const symbol = checker.getSymbolAtLocation(node);
      const target = symbol && symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
      for (const declaration of target?.declarations ?? []) {
        const file = declaration.getSourceFile();
        // Nested components expose their own parts unless the host explicitly forwards them.
        if (
          !file.isDeclarationFile &&
          file.fileName !== source.fileName &&
          !/\.(component|attributes)\.ts$/.test(file.fileName)
        ) {
          visit(declaration);
        }
      }
    }
    ts.forEachChild(node, visit);
  }

  visit(source);
  return hasShadowRoot ? parts : new Set();
}

module.exports = { collectComponentParts };
