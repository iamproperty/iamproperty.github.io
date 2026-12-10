/**
 * Finds CSS parts and slots in a component's TypeScript templates and referenced helpers.
 * The scan reads static source. It can pick up literal names in conditional branches without
 * constructing a DOM or running the component.
 */
const ts = require('typescript');
const { visitComponentSource } = require('./component-source.cjs');

const partName = /^-?[a-z_][\w-]*$/i;

function collectShadowReferences(source, checker) {
  const parts = new Set();
  const slots = new Set();
  let hasShadowRoot = false;

  function add(value) {
    for (const name of value.trim().split(/\s+/)) if (partName.test(name)) parts.add(name);
  }

  function addForwarded(value) {
    // exportparts accepts a comma-separated list of inner names or inner: outer aliases.
    // Document the name a consumer can target on this host.
    for (const entry of value.split(',')) {
      const names = entry.trim().split(/\s*:\s*/);
      if (names.length <= 2 && names.every((name) => partName.test(name))) add(names.at(-1));
    }
  }

  function readMarkup(value) {
    // Only inspect opening tags. Selectors that query a part or slot are not declarations.
    const markup = value.replace(/<!--[\s\S]*?-->/g, '');
    for (const [tag, element] of markup.matchAll(/<([a-z][\w:-]*)(?=[\s/>])(?:[^"'<>]|"[^"]*"|'[^']*')*>/gi)) {
      const isSlot = element.toLowerCase() === 'slot';
      let slotName = '';
      for (const [, attributeName, doubleQuoted, singleQuoted, unquoted] of tag.matchAll(
        /\s+([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g
      )) {
        const name = attributeName.toLowerCase();
        const attribute = doubleQuoted ?? singleQuoted ?? unquoted;
        if (name === 'part' && attribute) add(attribute);
        if (name === 'exportparts' && attribute) addForwarded(attribute);
        if (isSlot && name === 'name') slotName = attribute ?? '';
      }
      // An empty name represents a default slot. The interpolation marker below identifies
      // slot names that need a hand-written manual entry if they are part of the public API.
      if (isSlot && !slotName.includes('~')) slots.add(slotName);
    }
  }

  visitComponentSource(source, checker, (node) => {
    if (ts.isStringLiteralLike(node)) readMarkup(node.text);
    if (ts.isTemplateExpression(node)) {
      // Preserve static attributes on either side of interpolations, such as part="image"
      // in a tag with a dynamic src. Child expressions are still visited separately.
      readMarkup(node.head.text + node.templateSpans.map((span) => `~${span.literal.text}`).join(''));
    }

    // Some parts are assigned after the template is rendered. Extend this branch to recognise
    // another DOM API that adds parts using literal names.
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
  });

  // Light DOM wrappers can contain similar markup without owning slots or parts themselves.
  return hasShadowRoot ? { parts, slots } : { parts: new Set(), slots: new Set() };
}

module.exports = { collectShadowReferences };
