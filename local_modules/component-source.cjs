const ts = require('typescript');

function declarations(node, checker) {
  let symbol = node && checker.getSymbolAtLocation(node);
  if (symbol && symbol.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
  return symbol?.declarations ?? [];
}

// Walk component code and the shared declarations it references. A nested web component
// has its own reference, and metadata imports should never feed back into discovery.
function visitComponentSource(source, checker, inspect) {
  const visited = new Set();

  function visit(node) {
    if (visited.has(node)) return;
    visited.add(node);
    if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) return;

    inspect(node);
    if (ts.isIdentifier(node)) {
      for (const declaration of declarations(node, checker)) {
        const file = declaration.getSourceFile();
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
}

module.exports = { declarations, visitComponentSource };
