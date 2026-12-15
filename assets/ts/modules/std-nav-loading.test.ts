import { JSDOM } from 'jsdom';
import { it, expect } from './test.ts';
import { navTemplate } from './nav.ts';

const deferred = <T>(): { promise: Promise<T>; resolve: (value: T) => void; reject: (error: Error) => void } => {
  let resolve: (value: T) => void;
  let reject: (error: Error) => void;
  const promise = new Promise<T>((res, rej) => { resolve = res; reject = rej; });
  return { promise, resolve: resolve!, reject: reject! };
};
const flush = async (): Promise<void> => {
  for (let i = 0; i < 20; i++) await Promise.resolve();
};

it('loads navigation access independently of schema and dashboards, preserving refresh and disconnect isolation', async () => {
  const dom = new JSDOM('<body></body>', { url: 'https://hub.dev.iamproperty.group' });
  const globals = ['window', 'document', 'HTMLElement', 'CustomEvent', 'XMLHttpRequest', 'fetch'];
  const originals = globals.map((key) => Object.getOwnPropertyDescriptor(globalThis, key));
  for (const key of globals.filter((key) => key !== 'fetch')) {
    Object.defineProperty(globalThis, key, { value: dom.window[key], configurable: true, writable: true });
  }
  // Notifications are independent, and must never access the network in this test.
  globalThis.XMLHttpRequest = class { open(): void {} send(): void {} } as unknown as typeof XMLHttpRequest;
  try {
    const { default: STDNav } = await import('../components/std-nav/std-nav.component.ts');
    class Navigation extends STDNav {
      startup?: Promise<void>;
      connectedCallback(): Promise<void> {
        this.startup = super.connectedCallback();
        return this.startup;
      }
    }
    dom.window.customElements.define('iam-std-nav', Navigation);
    const schema = [{ attributes: { title: 'CRM', sections: [], links: [{
      title: 'Tasks', productKey: 'crm', featureKey: 'tasks',
      destinations: { linkedEnabled: '/tasks', linkedDisabled: '/disabled', unlinked: '/upgrade' },
    }] } }];
    const access = { data: { attributes: { features: { crm: ['tasks'] } } } };
    const dashboards = { data: { dashboards: [{ group: 'Win', suggestionLabel: 'Sales', lockedUrl: '/upgrade', requiredProducts: ['crm'], slug: 'sales' }] } };
    const response = (data: unknown): Response => ({ ok: true, json: async (): Promise<unknown> => data }) as Response;

    for (const scenario of ['access-first', 'dashboards-first', 'dashboard-error', 'access-error', 'disconnect', 'refresh', 'null-token', 'schema-error', 'primary', 'pre-upgrade', 'reconnect', 'remove-open', 'switch-dashboard-error', 'late-parent']) {
      const schemaResult = deferred<Response>();
      const accessResult = deferred<Response>();
      const dashboardResult = deferred<Response>();
      const calls: Array<{ url: string; signal?: AbortSignal | null }> = [];
      globalThis.fetch = (async (url: string, options?: RequestInit): Promise<Response> => {
        calls.push({ url, signal: options?.signal });
        if (url.includes('ecosystem-switcher')) return schemaResult.promise;
        if (url.includes('access-context')) return accessResult.promise;
        if (url.includes('dashboards')) return dashboardResult.promise;
        throw new Error(`Unexpected URL: ${url}`);
      }) as typeof fetch;
      const nav = document.createElement('iam-nav');
      if (scenario !== 'late-parent') nav.attachShadow({ mode: 'open' }).innerHTML = navTemplate;
      const element = document.createElement('iam-std-nav') as Navigation;
      if (scenario !== 'primary') element.setAttribute('slot', 'secondary');
      element.setAttribute('data-mode', 'dev');
      element.setAttribute('data-product', 'crm');
      let tokenCalls = 0;
      const provider = (): string | null => { tokenCalls++; return scenario === 'null-token' ? null : 'current-account-token'; };
      if (scenario === 'pre-upgrade') Object.defineProperty(element, 'getAccessToken', { value: provider, configurable: true });
      else element.getAccessToken = provider;
      nav.append(element);
      document.body.append(nav);
      await flush();
      expect(tokenCalls === 1);
      // Schema is still pending: authenticated requests must already be in flight.
      expect(calls.some((call) => call.url.includes('access-context')) === (scenario !== 'null-token'));
      expect(calls.some((call) => call.url.includes('dashboards')) === !['null-token', 'primary'].includes(scenario));

      if (scenario === 'late-parent') {
        // Vue wrappers import independently: the child can upgrade first.
        schemaResult.resolve(response(schema));
        accessResult.resolve(response(access));
        dashboardResult.resolve(response(dashboards));
        await flush();
        expect(nav.shadowRoot === null);
        expect(element.getAttribute('data-access-context-status') === 'loading');
        expect(nav.querySelector('[data-feature]') === null);
        dom.window.customElements.define('iam-nav', class extends dom.window.HTMLElement {
          constructor() {
            super();
            this.attachShadow({ mode: 'open' }).innerHTML = navTemplate;
          }
        });
        await element.startup;
        expect(element.getAttribute('data-access-context-status') === 'loaded');
        expect(nav.querySelector('[data-feature="tasks"]').getAttribute('href') === '/tasks');
        expect(nav.shadowRoot.querySelector('[data-required-products]').getAttribute('href') === 'https://hub.dev.iamproperty.group/insights/sales');
        nav.remove();
        continue;
      }

      if (scenario === 'schema-error') {
        // An invalid schema must not leave authentication requests unhandled.
        schemaResult.resolve(response({ invalid: true }));
        accessResult.resolve(response(access));
        dashboardResult.resolve(response(dashboards));
        await element.startup;
        expect(element.getAttribute('data-access-context-status') === 'error');
        expect(nav.querySelector('[data-feature]') === null);
        globalThis.fetch = (async (url: string): Promise<Response> => {
          calls.push({ url });
          return response(url.includes('ecosystem-switcher') ? schema : url.includes('access-context') ? access : dashboards);
        }) as typeof fetch;
        await element.refresh();
        expect(calls.filter((call) => call.url.includes('ecosystem-switcher')).length === 2);
        expect(element.getAttribute('data-access-context-status') === 'loaded');
        expect(nav.querySelector('[data-feature="tasks"]').getAttribute('href') === '/tasks');
        nav.remove();
        continue;
      }
      if (scenario === 'disconnect') {
        nav.remove();
        schemaResult.resolve(response(schema));
        accessResult.resolve(response(access));
        dashboardResult.resolve(response(dashboards));
        await element.startup;
        expect(nav.querySelector('[data-feature]') === null);
        expect(nav.shadowRoot.querySelector('#insights-menu') === null);
        expect(calls.filter((call) => call.signal).every((call) => call.signal.aborted));
        continue;
      }

      if (scenario === 'reconnect') {
        nav.remove();
        document.body.append(nav);
        await flush();
        expect(tokenCalls === 2);
      }
      schemaResult.resolve(response(schema));
      await flush();
      const link = nav.querySelector('[data-feature="tasks"]');
      expect(!!link && link.getAttribute('href') === '/upgrade');
      if (scenario === 'dashboards-first') {
        dashboardResult.resolve(response(dashboards));
        await flush();
        expect(link.getAttribute('href') === '/upgrade');
        expect(nav.shadowRoot.querySelector('[data-required-products]').getAttribute('href') === '/upgrade');
      }
      if (scenario === 'access-error') accessResult.reject(new Error('Access unavailable'));
      else accessResult.resolve(response(access));
      await flush();
      if (['access-error', 'null-token'].includes(scenario)) {
        expect(link.getAttribute('href') === '/upgrade');
        expect(element.getAttribute('data-access-context-status') === 'error');
      } else {
        // In particular, the unresolved dashboard request cannot hold up unlocking.
        expect(link.getAttribute('href') === '/tasks');
        expect(element.getAttribute('data-access-context-status') === 'loaded');
      }
      if (scenario === 'dashboard-error') dashboardResult.reject(new Error('Dashboard unavailable'));
      else dashboardResult.resolve(response(dashboards));
      await element.startup;
      if (!['dashboard-error', 'null-token', 'primary'].includes(scenario)) {
        expect(nav.shadowRoot.querySelector('[data-required-products]').getAttribute('href') === (scenario === 'access-error' ? '/upgrade' : 'https://hub.dev.iamproperty.group/insights/sales'));
      }
      if (scenario === 'reconnect') expect(nav.querySelectorAll('[data-feature="tasks"]').length === 1);
      if (scenario === 'dashboard-error') expect(element.getAttribute('data-access-context-status') === 'loaded');
      if (scenario === 'remove-open' || scenario === 'switch-dashboard-error') {
        (nav.querySelector('#insights-button') as HTMLElement).click();
        expect(nav.shadowRoot.querySelector('.backdrop').classList.contains('show'));
        if (scenario === 'remove-open') {
          element.remove();
          expect(nav.shadowRoot.querySelector('#insights-menu') === null);
        } else {
          globalThis.fetch = (async (url: string): Promise<Response> => {
            if (url.includes('dashboards')) throw new Error('New account dashboards unavailable');
            return response(access);
          }) as typeof fetch;
          await element.refresh();
          expect(nav.shadowRoot.querySelectorAll('[data-required-products], .group-title').length === 0);
          expect(element.getAttribute('data-access-context-status') === 'loaded');
        }
        expect(!nav.classList.contains('open'));
        expect(!nav.shadowRoot.querySelector('.backdrop').classList.contains('show'));
      }
      if (scenario === 'refresh') {
        // A successful repeat must replace dashboard entries, and reset existing
        // Insights links without throwing before it starts the fresh access call.
        await element.refresh();
        expect(nav.shadowRoot.querySelectorAll('[data-required-products]').length === 1);
        expect(calls.filter((call) => call.url.includes('access-context')).length === 2);
        const staleAccess = deferred<Response>();
        const staleDashboards = deferred<Response>();
        globalThis.fetch = (async (url: string): Promise<Response> => url.includes('access-context') ? staleAccess.promise : staleDashboards.promise) as typeof fetch;
        const staleRefresh = element.refresh();
        await flush();
        expect(link.getAttribute('href') === '/upgrade');
        // Simulate an account switch while both old-account responses are pending.
        element.getAccessToken = (): null => null;
        await flush();
        staleAccess.resolve(response(access));
        staleDashboards.resolve(response(dashboards));
        await staleRefresh;
        expect(link.getAttribute('href') === '/upgrade');
        expect(element.getAttribute('data-access-context-status') === 'error');
        expect(nav.shadowRoot.querySelectorAll('[data-required-products]').length === 0);
      }
      nav.remove();
    }
  } finally {
    dom.window.close();
    globals.forEach((key, index) => {
      if (originals[index]) Object.defineProperty(globalThis, key, originals[index]);
      else delete globalThis[key];
    });
  }
});
