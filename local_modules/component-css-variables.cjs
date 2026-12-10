// Component families and themes whose custom properties use a different prefix.
const sharedPrefixes = {
  barchart: ['chart'],
  doughnutchart: ['chart', 'doughnut'],
  'filter-card': ['card'],
  'record-card': ['card', 'record'],
  'video-card': ['card', 'video'],
  'milestone-group': ['milestone'],
  notification: ['colour-notification'],
  rankings: ['leaderboard'],
  'table-advanced': ['table'],
  'table-ajax': ['table'],
  'table-basic': ['table'],
  'table-data': ['table'],
};

function createVariableScanner(components) {
  const references = new Map(components.map((name) => [name, { host: new Set(), local: new Set(), uses: new Set() }]));
  const globalDefaults = new Set();

  function scan(rule, component, isHost) {
    const { host, local, uses } = references.get(component);
    rule.each((declaration) => {
      if (declaration.type !== 'decl') return;

      if (declaration.prop.startsWith('--')) (isHost ? host : local).add(declaration.prop);
      for (const [, name] of declaration.value.matchAll(/\bvar\(\s*(--[\w-]+)\s*(?=[,)])/g)) uses.add(name);
    });
  }

  function scanGlobalDefaults(rule) {
    if (!rule.selectors.some((selector) => /^(?::root|html|body)(?:$|[.:\[])/.test(selector.trim()))) return;
    rule.each((declaration) => {
      if (declaration.type === 'decl' && declaration.prop.startsWith('--')) globalDefaults.add(declaration.prop);
    });
  }

  function variables() {
    return new Map(
      [...references].map(([component, { host, local, uses }]) => {
        const prefixes = [component, ...(sharedPrefixes[component] ?? [])];
        // A host default or a component-prefixed input can be overridden by a caller.
        // Descendant-local variables usually hold computed values or internal state.
        const exposed = [...uses].filter(
          (name) =>
            host.has(name) ||
            (prefixes.some((prefix) => name.startsWith(`--${prefix}-`)) &&
              (!local.has(name) || globalDefaults.has(name)))
        );
        return [component, new Set(exposed)];
      })
    );
  }

  return { scan, scanGlobalDefaults, variables };
}

module.exports = { createVariableScanner };
