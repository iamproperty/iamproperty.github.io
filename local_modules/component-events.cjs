const ts = require('typescript');
const { declarations, visitComponentSource } = require('./component-source.cjs');

// Native events relayed on a child field are usually implementation details. A component
// can still expose one explicitly by dispatching it on its own host or documenting it by hand.
const nativeRelays = new Set(['change', 'click', 'close', 'input', 'submit']);
const internalEvents = new Set(['navigation-variable-bind', 'tags-set']);
const eventConstructors = new Set(['CustomEvent', 'Event']);

function collectComponentEvents(source, checker) {
  const events = new Set();

  // Resolve literal names and event variables, including names chosen by a conditional.
  // Code that computes names at runtime can opt in with a manual reference entry.
  function resolve(node, read, visited = new Set()) {
    if (!node || visited.has(node)) return [];
    visited.add(node);
    if (ts.isParenthesizedExpression(node) || ts.isAsExpression(node) || ts.isNonNullExpression(node)) {
      return resolve(node.expression, read, visited);
    }
    if (ts.isConditionalExpression(node)) {
      return [...resolve(node.whenTrue, read, visited), ...resolve(node.whenFalse, read, visited)];
    }
    if (ts.isIdentifier(node)) {
      return declarations(node, checker).flatMap((entry) =>
        ts.isVariableDeclaration(entry) ? resolve(entry.initializer, read, visited) : []
      );
    }
    return read(node);
  }

  visitComponentSource(source, checker, (node) => {
    if (!ts.isCallExpression(node) || !ts.isPropertyAccessExpression(node.expression)) return;
    const { expression: receiver, name } = node.expression;
    if (name.text !== 'dispatchEvent') return;

    // Start at dispatchEvent so a constructed event that is never sent stays out of the docs.
    const names = resolve(node.arguments[0], (event) => {
      if (
        !ts.isNewExpression(event) ||
        !ts.isIdentifier(event.expression) ||
        !eventConstructors.has(event.expression.text)
      ) {
        return [];
      }
      return resolve(event.arguments?.[0], (type) => (ts.isStringLiteralLike(type) && type.text ? [type.text] : []));
    });
    for (const name of names) {
      if (internalEvents.has(name)) continue;
      if (!nativeRelays.has(name) || receiver.kind === ts.SyntaxKind.ThisKeyword) events.add(name);
    }
  });

  return events;
}

module.exports = { collectComponentEvents };
